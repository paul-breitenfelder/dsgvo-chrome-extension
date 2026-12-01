import { DB } from './rules.js';
import { scanPage } from './scanner.js';
import { analyze, SEVERITY } from './analyze.js';
import { toMarkdown, toHTML, esc } from './report.js';
import { CONFIG } from './config.js';

const $ = (s) => document.querySelector(s);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const state = { tab: null, raw: null, report: null, filter: 'all', busy: false };

// ---------------------------------------------------------------- UI-Helfer
function showView(name) {
  ['loading', 'error', 'results'].forEach((v) => $('#view-' + v).classList.toggle('hidden', v !== name));
}
function setLoading(text) {
  $('#loading-text').textContent = text;
  showView('loading');
  setBusy(true);
}
function setBusy(b) {
  state.busy = b;
  ['#btn-rescan', '#btn-deep', '#btn-fresh'].forEach((s) => { $(s).disabled = b; });
  ['#btn-export', '#btn-copy'].forEach((s) => { $(s).disabled = b || !state.report; });
}
function showError(title, text) {
  $('#error-title').textContent = title;
  $('#error-text').textContent = text;
  showView('error');
  setBusy(false);
  ['#btn-deep', '#btn-fresh', '#btn-export', '#btn-copy'].forEach((s) => { $(s).disabled = true; });
}
let toastTimer;
function toast(msg, ms = 3200) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

// ---------------------------------------------------------------- Berechtigungen & Cookies
const thirdPartyBases = (raw) => Array.from(new Set(raw.resources.filter((r) => r.thirdParty && r.base && !/^\d+(\.\d+){3}$/.test(r.base)).map((r) => r.base))).slice(0, 60);

function originsFor(raw) {
  const bases = [raw.base, ...thirdPartyBases(raw)];
  return Array.from(new Set(bases.flatMap((b) => [`*://${b}/*`, `*://*.${b}/*`])));
}
const hasPageAccess = (raw) => chrome.permissions.contains({ origins: [`*://*.${raw.base}/*`] });

async function collectCookies(raw) {
  const out = new Map();
  const put = (c) => out.set(`${c.storeId}|${c.domain}|${c.path}|${c.name}`, c);
  try { (await chrome.cookies.getAll({ url: raw.url })).forEach(put); } catch (e) { /* ignore */ }
  for (const d of [raw.base, ...thirdPartyBases(raw)]) {
    try { (await chrome.cookies.getAll({ domain: d })).forEach(put); } catch (e) { /* ignore */ }
  }
  return Array.from(out.values());
}

// ---------------------------------------------------------------- Scan
async function injectScan() {
  const [res] = await chrome.scripting.executeScript({
    target: { tabId: state.tab.id },
    world: 'MAIN',
    func: scanPage,
    args: [{ services: DB.services, cmps: DB.cmps }],
  });
  if (!res || !res.result) throw new Error('Die Seite hat keine Daten zurückgegeben.');
  return res.result;
}

async function runScan(text = 'Seite wird analysiert …') {
  setLoading(text);
  const started = Date.now();
  // Ladeanzeige mindestens CONFIG.minLoading ms zeigen, damit sie nicht nur kurz aufblitzt
  const holdLoading = () => sleep(Math.max(0, CONFIG.minLoading - (Date.now() - started)));
  try {
    const raw = await injectScan();
    state.raw = raw;
    let cookies = null;
    if (await hasPageAccess(raw)) {
      cookies = (await collectCookies(raw)).map((c) => ({ name: c.name, domain: c.domain, path: c.path, httpOnly: c.httpOnly, secure: c.secure, session: c.session }));
    }
    state.report = analyze(raw, cookies);
    saveCache(raw, state.report);
    await holdLoading();
    render(state.report);
    maybeAskForRating();
  } catch (e) {
    console.error(e);
    await holdLoading();
    showError('Scan fehlgeschlagen', friendlyError(e));
  } finally {
    setBusy(false);
  }
}

// ---------------------------------------------------------------- Ergebnis-Cache pro Tab
// Wird das Popup erneut geöffnet, ohne dass die Seite neu geladen wurde, wird das letzte
// Ergebnis sofort gezeigt. Der Cache liegt in chrome.storage.session (nur bis Browser-Ende).
const cacheKey = (tabId) => 'scan_' + tabId;

function slimRaw(raw) {
  // Nur was für Erweiterte Analyse / Erstbesuch noch gebraucht wird
  const bases = Array.from(new Set(raw.resources.filter((r) => r.thirdParty).map((r) => r.base)));
  return { url: raw.url, host: raw.host, base: raw.base, timeOrigin: raw.timeOrigin, resources: bases.map((base) => ({ base, thirdParty: true })) };
}

function saveCache(raw, report) {
  chrome.storage.session.set({ [cacheKey(state.tab.id)]: { url: raw.url, timeOrigin: raw.timeOrigin, raw: slimRaw(raw), report } })
    .catch((e) => console.warn('Cache nicht gespeichert', e));
}

async function showCached(tab) {
  const key = cacheKey(tab.id);
  const { [key]: c } = await chrome.storage.session.get(key);
  if (!c || c.url !== tab.url) return false;
  try {
    // Gleicher Seitenaufruf? timeOrigin ändert sich bei jedem Neuladen bzw. jeder Navigation.
    const [res] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, world: 'MAIN', func: () => performance.timeOrigin });
    if (!res || res.result !== c.timeOrigin) return false;
  } catch (e) {
    return false;
  }
  state.raw = c.raw;
  state.report = c.report;
  render(c.report);
  setBusy(false);
  return true;
}

function friendlyError(e) {
  const m = String((e && e.message) || e);
  if (/Cannot access|cannot be scripted|permission/i.test(m)) {
    return 'Kein Zugriff auf diese Seite. Klicke erneut auf das Erweiterungssymbol, während der Tab aktiv ist.';
  }
  if (/No tab|Frame with ID|was removed/i.test(m)) return 'Der Tab wurde geschlossen oder neu geladen. Bitte erneut öffnen.';
  return m;
}

function reloadTab() {
  return new Promise((resolve) => {
    const id = state.tab.id;
    const done = () => { chrome.tabs.onUpdated.removeListener(listener); clearTimeout(timer); resolve(); };
    const listener = (tabId, info) => { if (tabId === id && info.status === 'complete') done(); };
    const timer = setTimeout(done, 25000);
    chrome.tabs.onUpdated.addListener(listener);
    chrome.tabs.reload(id, { bypassCache: true });
  });
}

function requestAccess(action) {
  const origins = originsFor(state.raw);
  // Falls sich das Popup durch den Berechtigungsdialog schließt, beim nächsten Öffnen fortsetzen.
  // Bewusst ohne await: permissions.request muss direkt im Klick-Handler laufen.
  chrome.storage.session.set({ pending: { action, tabId: state.tab.id, origins, at: Date.now() } });
  return chrome.permissions.request({ origins })
    .then((granted) => {
      chrome.storage.session.remove('pending');
      if (!granted) toast('Berechtigung nicht erteilt – erweiterte Prüfung übersprungen.');
      return granted;
    })
    .catch((e) => {
      console.error(e);
      chrome.storage.session.remove('pending');
      toast('Berechtigung konnte nicht angefragt werden: ' + e.message, 5000);
      return false;
    });
}

async function deepAnalysis() {
  if (!state.raw || state.busy) return;
  if (!(await requestAccess('deep'))) return;
  await runScan('Cookies werden ausgelesen …');
}

async function freshVisit() {
  if (!state.raw || state.busy) return;
  if (!(await requestAccess('fresh'))) return;
  await doFreshVisit();
}

async function doFreshVisit() {
  setLoading('Cookies und Speicher werden gelöscht …');
  try {
    const raw = state.raw || (await injectScan());
    const cookies = await collectCookies(raw);
    await Promise.all(cookies.map((c) => {
      const host = c.domain.replace(/^\./, '');
      const url = `${c.secure ? 'https' : 'http'}://${host}${c.path || '/'}`;
      return chrome.cookies.remove({ url, name: c.name, storeId: c.storeId }).catch(() => null);
    }));
    await chrome.scripting.executeScript({
      target: { tabId: state.tab.id },
      func: () => { try { localStorage.clear(); } catch (e) { /* */ } try { sessionStorage.clear(); } catch (e) { /* */ } },
    });
    setLoading('Seite wird neu geladen …');
    await reloadTab();
    setLoading('Warte auf nachgeladene Skripte …');
    await sleep(CONFIG.settleDelay);
    await runScan('Erstbesuch wird analysiert …');
    toast(`${cookies.length} Cookies gelöscht – Ergebnis zeigt den Zustand vor jeder Einwilligung.`, 4200);
  } catch (e) {
    console.error(e);
    showError('Erstbesuch-Simulation fehlgeschlagen', friendlyError(e));
  }
}

// ---------------------------------------------------------------- Rendern
const ICON = {
  critical: '<svg class="sev-icon sev-critical" viewBox="0 0 16 16" aria-hidden="true"><path d="M5.3 1.5h5.4l3.8 3.8v5.4l-3.8 3.8H5.3l-3.8-3.8V5.3z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="m6 6 4 4m0-4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  warning: '<svg class="sev-icon sev-warning" viewBox="0 0 16 16" aria-hidden="true"><path d="M7.1 2.2a1 1 0 0 1 1.8 0l5.6 10.3a1 1 0 0 1-.9 1.5H2.4a1 1 0 0 1-.9-1.5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 6.2v3.2M8 11.6v.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  info: '<svg class="sev-icon sev-info" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 7.2v3.6M8 5.2v.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  ok: '<svg class="sev-icon sev-ok" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m5.4 8.2 1.8 1.8 3.4-3.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const CHEVRON = '<svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="m6 4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SEV_PLURAL = { critical: 'Kritisch', warning: 'Warnungen', info: 'Hinweise', ok: 'OK' };
const CAT_LABEL = { ...Object.fromEntries(Object.entries(DB.categories).map(([k, v]) => [k, v.label])), cmp: 'Consent-Tool', unknown: 'unbekannt', necessary: 'notwendig', consent: 'Einwilligung', functional: 'funktional', analytics: 'Analyse', marketing: 'Marketing' };

function render(r) {
  showView('results');
  const C = 2 * Math.PI * 27;
  $('#ring-fg').style.strokeDasharray = `${(C * r.score) / 100} ${C}`;
  $('#ring').className = 'ring ' + r.grade.key;
  $('#score').textContent = r.score;
  $('#grade').textContent = r.grade.label;
  $('#grade-text').textContent = r.grade.text;
  $('#stats').innerHTML = ['critical', 'warning', 'info', 'ok'].map((s) => `
    <div class="stat ${s}${r.counts[s] ? '' : ' zero'}">
      <div class="stat-num">${r.counts[s]}</div>
      <div class="stat-label">${SEV_PLURAL[s]}</div>
    </div>`).join('');

  $('#consent-note').className = 'flash ' + r.consentState;
  $('#consent-label').textContent = r.consent.label;
  $('#consent-text').textContent = r.consent.text + (r.consentArtifacts.length ? ' Gefunden: ' + r.consentArtifacts.slice(0, 3).join(', ') + '.' : '');

  $('#btn-deep').textContent = r.meta.deep ? 'Cookies neu auslesen' : 'Erweiterte Analyse';
  $('#btn-deep').title = 'Liest alle Cookies (inkl. HttpOnly und Drittanbieter) aus. Benötigt eine einmalige Berechtigung für diese Domains.';
  $('#btn-fresh').title = 'Löscht Cookies und Speicher dieser Seite und lädt sie neu – so siehst du, was vor einer Einwilligung passiert. Du wirst dabei ggf. ausgeloggt.';

  renderFilters(r);
  renderFindings(r);
  renderThirdParty(r);
  renderCookies(r);
}

function renderFilters(r) {
  const opts = [['all', 'Alle', r.findings.length], ['critical', 'Kritisch', r.counts.critical], ['warning', 'Warnung', r.counts.warning], ['info', 'Hinweis', r.counts.info], ['ok', 'OK', r.counts.ok]];
  $('#filters').innerHTML = opts.map(([k, l, n]) =>
    `<button class="tab filter ${state.filter === k ? 'active' : ''}" data-f="${k}" role="tab" aria-selected="${state.filter === k}">${l}<span class="counter">${n}</span></button>`).join('');
}

function findingHTML(f) {
  const hasBody = f.text || f.fix || f.law || (f.items && f.items.length);
  const open = f.sev === 'critical' ? ' open' : '';
  return `<details class="finding${hasBody ? '' : ' static'}"${open}>
    <summary>${ICON[f.sev]}<span class="t">${esc(f.title)}</span><span class="label">${esc(f.group)}</span>${hasBody ? CHEVRON : '<span style="width:14px;flex:none"></span>'}</summary>
    ${hasBody ? `<div class="body">
      ${f.text ? `<p>${esc(f.text)}</p>` : ''}
      ${f.fix ? `<p class="callout"><strong>Empfehlung:</strong> ${esc(f.fix)}</p>` : ''}
      ${f.law ? `<p class="law">Grundlage: ${esc(f.law)}</p>` : ''}
      ${f.items && f.items.length ? `<ul class="items">${f.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}
    </div>` : ''}
  </details>`;
}

function renderFindings(r) {
  const sevs = state.filter === 'all' ? ['critical', 'warning', 'info', 'ok'] : [state.filter];
  const html = sevs.map((sev) => {
    const list = r.findings.filter((f) => f.sev === sev);
    if (!list.length) return '';
    return `<div class="box">
      <div class="box-header"><span class="sev-head sev-${sev}">${ICON[sev]}<span style="color:var(--heading)">${SEV_PLURAL[sev]}</span></span><span class="counter">${list.length}</span></div>
      ${list.map(findingHTML).join('')}
    </div>`;
  }).join('');
  $('#findings').innerHTML = html || '<div class="box"><p class="empty">Keine Befunde in dieser Kategorie.</p></div>';
  document.querySelectorAll('.finding.static summary').forEach((s) => s.addEventListener('click', (e) => e.preventDefault()));
}

function renderThirdParty(r) {
  $('#tp-count').textContent = r.thirdParty.length;
  $('#tp-list').innerHTML = r.thirdParty.length
    ? r.thirdParty.map((t) => `<div class="row"><span class="h"><code>${esc(t.host)}</code><span class="sub">${t.count}× ${esc(t.types.join(', '))}</span></span>
        <span class="badge ${esc(t.kind)}">${esc(t.label || CAT_LABEL[t.kind] || t.kind)}</span></div>`).join('')
    : '<p class="empty">Keine Verbindungen zu fremden Domains erkannt.</p>';
}

function renderCookies(r) {
  const ls = (r.storage && r.storage.local) || [];
  const ss = (r.storage && r.storage.session) || [];
  $('#cookie-count').textContent = r.cookies.length;
  let html = `<p class="sub-title">Cookies${r.meta.deep ? '' : ' · nur JS-lesbar, Hauptdomain'}</p>`;
  html += r.cookies.length
    ? r.cookies.map((c) => `<div class="row"><span class="h"><code>${esc(c.name)}</code><span class="sub">${esc(c.domain)}${c.httpOnly ? ' · HttpOnly' : ''}${c.service ? ' · ' + esc(c.service) : ''}</span></span>
        <span class="badge ${esc(c.category)}">${esc(CAT_LABEL[c.category] || c.category)}</span></div>`).join('')
    : '<p class="empty">Keine Cookies gefunden.</p>';
  html += `<p class="sub-title">localStorage · ${ls.length}</p>`;
  html += ls.length ? `<p class="kv">${ls.map(esc).join(', ')}</p>` : '<p class="empty">leer</p>';
  html += `<p class="sub-title">sessionStorage · ${ss.length}</p>`;
  html += ss.length ? `<p class="kv">${ss.map(esc).join(', ')}</p>` : '<p class="empty">leer</p>';
  $('#cookie-list').innerHTML = html;
}

// ---------------------------------------------------------------- Export
function exportHTML() {
  if (!state.report) return;
  const blob = new Blob([toHTML(state.report)], { type: 'text/html' });
  const a = document.createElement('a');
  const date = new Date().toISOString().slice(0, 10);
  a.href = URL.createObjectURL(blob);
  a.download = `dsgvo-scan_${state.report.meta.host}_${date}.html`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
async function copyText() {
  if (!state.report) return;
  try {
    await navigator.clipboard.writeText(toMarkdown(state.report));
    toast('Bericht in die Zwischenablage kopiert.');
  } catch (e) {
    toast('Kopieren fehlgeschlagen.');
  }
}

// ---------------------------------------------------------------- Spenden: Ko-fi-Formular im Popup
// Das Formular wird erst nach dem Klick geladen. Vorher gehen keine Daten an Ko-fi.
function initDonate() {
  const view = $('#donate-view');
  $('#donate-label').textContent = CONFIG.donate.label;
  $('#donate-open').href = CONFIG.donate.url;
  const close = () => { view.classList.add('hidden'); $('#btn-donate').focus(); };
  $('#btn-donate').addEventListener('click', () => {
    if (!$('#kofiframe')) {
      const f = document.createElement('iframe');
      f.id = 'kofiframe';
      f.src = CONFIG.donate.embed;
      f.title = 'Ko-fi: ' + CONFIG.donate.label;
      f.allow = 'payment';
      $('#donate-frame').append(f);
    }
    view.classList.remove('hidden');
    $('#btn-donate-back').focus();
  });
  $('#btn-donate-back').addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !view.classList.contains('hidden')) close(); });
}

// ---------------------------------------------------------------- Bewertung & Teilen nach dem ersten erfolgreichen Scan
// Erscheint genau einmal. Gespeichert wird nur der Vermerk „rateAsked“ in chrome.storage.local, ohne Bezug
// zu geprüften Seiten. Daten gehen erst an Google, wenn „Bewerten“ oder ein geteilter Link geöffnet wird.
const RATE_KEY = 'rateAsked';
let rateTimer;

async function maybeAskForRating() {
  try {
    const { [RATE_KEY]: asked } = await chrome.storage.local.get(RATE_KEY);
    if (asked) return;
  } catch (e) {
    return;
  }
  clearTimeout(rateTimer);
  rateTimer = setTimeout(async () => {
    if (state.busy || !$('#donate-view').classList.contains('hidden')) return;
    await chrome.storage.local.set({ [RATE_KEY]: Date.now() }).catch(() => null);
    $('#rate-view').classList.remove('hidden');
    $('#btn-rate').focus();
  }, CONFIG.store.promptDelay);
}

function closeRating() {
  $('#rate-view').classList.add('hidden');
}

async function shareTool() {
  const data = { title: 'DSGVO-Scanner', text: CONFIG.store.shareText, url: CONFIG.store.share };
  if (navigator.share) {
    try {
      await navigator.share(data);
      return;
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(`${data.text} ${data.url}`);
    toast('Link kopiert – schick ihn an deine Freunde.');
  } catch (e) {
    toast('Kopieren fehlgeschlagen.');
  }
}

function initRating() {
  $('#btn-rate').href = CONFIG.store.reviews;
  $('#btn-rate').addEventListener('click', () => setTimeout(closeRating, 300));
  $('#btn-share').addEventListener('click', shareTool);
  $('#btn-rate-close').addEventListener('click', closeRating);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#rate-view').classList.contains('hidden')) closeRating(); });
}

// ---------------------------------------------------------------- Init
function bind() {
  $('#btn-rescan').addEventListener('click', () => !state.busy && runScan());
  $('#btn-deep').addEventListener('click', deepAnalysis);

  // Zweistufige Bestätigung, da Cookies gelöscht werden (Logout möglich)
  let armed = false; let armTimer;
  $('#btn-fresh').addEventListener('click', () => {
    const b = $('#btn-fresh');
    if (!armed) {
      armed = true; b.classList.add('confirm'); b.textContent = 'Cookies löschen & neu laden?';
      armTimer = setTimeout(() => { armed = false; b.classList.remove('confirm'); b.textContent = 'Erstbesuch simulieren'; }, 4000);
      return;
    }
    clearTimeout(armTimer); armed = false; b.classList.remove('confirm'); b.textContent = 'Erstbesuch simulieren';
    freshVisit();
  });

  $('#filters').addEventListener('click', (e) => {
    const b = e.target.closest('.filter');
    if (!b || !state.report) return;
    state.filter = b.dataset.f;
    renderFilters(state.report);
    renderFindings(state.report);
  });
  $('#btn-export').addEventListener('click', exportHTML);
  $('#btn-copy').addEventListener('click', copyText);
  initDonate();
  initRating();
}

async function init() {
  bind();
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  state.tab = tab;
  const url = (tab && tab.url) || '';
  let host = '';
  try { host = new URL(url).hostname; } catch (e) { /* ignore */ }
  $('#site').textContent = host || url || '–';

  if (!/^https?:\/\//.test(url)) {
    return showError('Diese Seite kann nicht geprüft werden', 'Der Scanner funktioniert nur auf normalen Webseiten (http/https) – nicht auf Browser-internen Seiten, neuen Tabs oder lokalen Dateien.');
  }
  if (/^https:\/\/(chromewebstore\.google\.com|chrome\.google\.com\/webstore)/.test(url)) {
    return showError('Chrome Web Store', 'Erweiterungen dürfen den Chrome Web Store aus Sicherheitsgründen nicht auslesen.');
  }

  // Fortsetzen, falls der Berechtigungsdialog das Popup geschlossen hat
  const { pending } = await chrome.storage.session.get('pending');
  if (pending) await chrome.storage.session.remove('pending');
  if (pending && pending.tabId === tab.id && Date.now() - pending.at < 120000 && (await chrome.permissions.contains({ origins: pending.origins }))) {
    if (pending.action === 'fresh') {
      state.raw = await injectScan().catch(() => null);
      return doFreshVisit();
    }
    return runScan('Cookies werden ausgelesen …');
  }
  if (await showCached(tab)) return;
  runScan();
}

init();
