// Online-Scanner: Formular, Ergebnisansicht, teilbarer Report-Link und Bewertungsbitte.
// Speichert nichts im Browser (kein localStorage, keine Cookies). Der Report-Link trägt das Ergebnis im #-Teil der URL,
// der nie an einen Server geschickt wird.
const I = JSON.parse(document.getElementById('i18n').textContent);
const S = I.scan;
const results = document.querySelector('[data-results]');
const hero = document.querySelector('[data-hero]');
const SEV = ['critical', 'warning', 'info', 'ok'];
const RING = 169.646;
let scansThisVisit = 0;
let reviewDismissed = false;

const track = (name, props) => { try { window.plausible && window.plausible(name, props ? { props } : undefined); } catch (e) { /* ignore */ } };

// ------------------------------------------------------------ DOM-Helfer (nur textContent, nie innerHTML mit Daten)
function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  return el;
}
const svg = (markup) => { const t = document.createElement('template'); t.innerHTML = markup; return t.content.firstChild; };
const CHEV = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const fmtDate = (iso) => new Intl.DateTimeFormat(I.lang, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso));
const fill = (s, vars) => String(s).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');

// ------------------------------------------------------------ Report-Link: deflate + base64url im Hash
const b64url = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64url = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
async function pack(obj) {
  const stream = new Blob([JSON.stringify(obj)]).stream().pipeThrough(new CompressionStream('deflate-raw'));
  return b64url(new Uint8Array(await new Response(stream).arrayBuffer()));
}
async function unpack(s) {
  const stream = new Blob([unb64url(s)]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return JSON.parse(await new Response(stream).text());
}
const slim = (r) => ({
  v: 1,
  meta: { url: r.meta.url, host: r.meta.host, scannedAt: r.meta.scannedAt },
  score: r.score, grade: { key: r.grade.key }, counts: r.counts, consentState: r.consentState,
  findings: r.findings.map(({ sev, group, title, text, fix, law, items }) => ({ sev, group, title, text, fix, law, items: (items || []).slice(0, 12) })),
  services: (r.services || []).map((s) => s.id).filter(Boolean),
});

// ------------------------------------------------------------ Darstellung
function summary(r) {
  const grade = S.grades[r.grade.key] || S.grades.mid;
  const ringSvg = svg('<svg viewBox="0 0 64 64" aria-hidden="true"><circle class="ring-bg" cx="32" cy="32" r="27"/><circle class="ring-fg" cx="32" cy="32" r="27"/></svg>');
  ringSvg.querySelector('.ring-fg').style.strokeDasharray = `${(RING * Number(r.score || 0)) / 100} ${RING}`; // per CSSOM, CSP-konform
  const ring = h('div', { class: `ring ${r.grade.key}` }, ringSvg, h('span', {}, r.score));
  const consent = S.consent[r.consentState];
  return h('div', { class: 'panel summary' },
    h('div', { class: 'sum-head' }, ring,
      h('div', {},
        h('p', { class: 'sum-eyebrow' }, `${S.score_label} · ${r.meta.host}`),
        h('h2', { class: `sum-grade ${r.grade.key}` }, grade.label),
        h('p', { class: 'muted' }, `${grade.text} ${fill(S.checked_at, { date: fmtDate(r.meta.scannedAt) })}`))),
    h('div', { class: 'stats' }, SEV.map((k) => h('div', { class: `stat ${k}` }, h('b', {}, r.counts[k] || 0), h('span', {}, S.counts[k])))),
    consent && r.consentState !== 'stored' ? h('div', { class: `flash ${r.consentState}` }, h('p', { class: 'flash-t' }, consent.label), h('p', {}, consent.text)) : null);
}

function findingsPanel(r) {
  const list = h('div', { class: 'findings' });
  const draw = (sev) => {
    list.replaceChildren(...r.findings.filter((f) => !sev || f.sev === sev).map((f, i) => {
      const hay = [f.title, ...(f.items || [])].join(' ');
      const art = (r.services || []).map((id) => I.articles[id]).find((a) => a && hay.includes(a.name));
      return h('details', { class: `finding ${f.sev}`, open: i === 0 && f.sev !== 'ok' },
        h('summary', {}, h('span', { class: `dot ${f.sev}` }), h('span', { class: 'f-title' }, f.title), f.group ? h('span', { class: 'tag' }, f.group) : null, svg(CHEV)),
        h('div', { class: 'f-body' },
          f.text ? h('p', {}, f.text) : null,
          f.items && f.items.length ? h('ul', {}, f.items.map((x) => h('li', {}, x))) : null,
          f.fix ? h('p', { class: 'callout' }, h('strong', {}, `${S.recommendation}: `), f.fix) : null,
          f.law || art ? h('p', { class: 'law' }, f.law ? `${S.law}: ${f.law}` : '', f.law && art ? ' · ' : '', art ? h('a', { href: art.url }, art.titel) : null) : null));
    }));
  };
  const tabs = h('div', { class: 'tabs', role: 'group', 'aria-label': S.filter_label });
  const tabBtn = (sev, label, n) => h('button', { type: 'button', 'aria-pressed': sev === null ? 'true' : 'false', onclick: (e) => {
    tabs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    e.currentTarget.setAttribute('aria-pressed', 'true');
    draw(sev);
  } }, label, h('span', { class: 'counter' }, n));
  tabs.append(tabBtn(null, S.all, r.findings.length), ...SEV.filter((k) => r.counts[k]).map((k) => tabBtn(k, S.counts[k], r.counts[k])));
  draw(null);
  return h('div', { class: 'panel flush' }, tabs, list);
}

function relatedPanel(r) {
  const seen = new Set();
  const arts = (r.services || []).map((id) => I.articles && I.articles[id]).filter((a) => a && !seen.has(a.url) && seen.add(a.url));
  if (!arts.length) return null;
  return h('div', { class: 'panel' }, h('h2', { class: 'h3' }, S.related), h('ul', { class: 'related' }, arts.slice(0, 6).map((a) => h('li', {}, h('a', { href: a.url }, a.titel)))));
}

async function sharePanel(r) {
  const url = `${location.origin}/${I.lang}#r=${await pack(slim(r))}`;
  const input = h('input', { readonly: true, value: url, 'aria-label': S.share_title, class: 'mono', onfocus: (e) => e.target.select() });
  const btn = h('button', { type: 'button', class: 'btn btn-sm btn-ghost', onclick: async () => {
    try { await navigator.clipboard.writeText(url); } catch (e) { input.select(); document.execCommand('copy'); }
    btn.textContent = S.copied;
    track('Report geteilt');
    setTimeout(() => { btn.textContent = S.copy; }, 2000);
  } }, S.copy);
  return h('div', { class: 'panel' },
    h('h2', { class: 'h3' }, S.share_title),
    h('p', { class: 'muted small' }, S.share_text),
    h('div', { class: 'copyrow' }, input, btn),
    h('p', { class: 'badge' }, svg('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 4.5 5.5v5.8c0 4.6 3.1 8.8 7.5 10.2 4.4-1.4 7.5-5.6 7.5-10.2V5.5L12 2.5Z" fill="currentColor"/></svg>'), S.share_badge));
}

function reviewPanel() {
  if (scansThisVisit < 3 || reviewDismissed) return null;
  const reviewUrl = /\/detail\//.test(I.storeUrl) ? I.storeUrl.replace(/\/?$/, '/reviews') : I.storeUrl;
  const panel = h('div', { class: 'panel accent' },
    h('h2', { class: 'h3' }, S.review_title),
    h('p', { class: 'small' }, S.review_text),
    h('div', { class: 'row' },
      h('a', { class: 'btn btn-sm', href: reviewUrl, target: '_blank', rel: 'noopener', onclick: () => track('Bewertung') }, S.review_button),
      h('button', { type: 'button', class: 'btn btn-sm btn-ghost', onclick: () => { reviewDismissed = true; panel.remove(); } }, S.review_later)));
  return panel;
}

const extPanel = () => h('div', { class: 'panel' },
  h('h2', { class: 'h3' }, S.ext_title), h('p', { class: 'muted small' }, S.ext_text),
  h('a', { class: 'more', href: I.storeUrl, onclick: () => track('Erweiterung', { ort: 'Ergebnis' }) }, `${S.ext_link} →`));

async function render(r, { shared = false } = {}) {
  const main = h('div', { class: 'res-main' }, summary(r), findingsPanel(r), relatedPanel(r),
    I.langNote && S.lang_note ? h('p', { class: 'small muted' }, S.lang_note) : null,
    h('p', { class: 'small muted' }, S.disclaimer));
  const aside = h('aside', { class: 'res-aside' }, shared ? null : await sharePanel(r), shared ? null : reviewPanel(), extPanel());
  const top = shared
    ? h('div', { class: 'sharedbar' }, h('p', {}, h('strong', {}, fill(S.shared_banner, { date: fmtDate(r.meta.scannedAt) }))), h('p', { class: 'small' }, S.shared_hint))
    : null;
  results.replaceChildren(h('div', { class: 'wrap' }, top, h('div', { class: 'res-grid' }, main, aside)));
  results.hidden = false;
  document.body.classList.add('has-results');
  results.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}

function showLoading(host) {
  let i = 0;
  const step = h('p', { class: 'muted' }, S.loading_steps[0]);
  results.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'panel loading', role: 'status' }, h('span', { class: 'spinner', 'aria-hidden': 'true' }), h('div', {}, h('p', { class: 'h3' }, `${S.loading} ${host}`), step))));
  results.hidden = false;
  results.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  const timer = setInterval(() => { i = (i + 1) % S.loading_steps.length; step.textContent = S.loading_steps[i]; }, 4500);
  return () => clearInterval(timer);
}

function showError(msg) {
  results.replaceChildren(h('div', { class: 'wrap' }, h('div', { class: 'panel error', role: 'alert' }, h('p', { class: 'h3' }, S.error_title), h('p', {}, msg))));
  results.hidden = false;
}

// ------------------------------------------------------------ Scan
async function runScan(value, form) {
  const url = String(value || '').trim();
  if (!url) return showError(S.error_empty);
  const btn = form && form.querySelector('button');
  if (btn) btn.disabled = true;
  const stop = showLoading(url.replace(/^https?:\/\//, '').replace(/\/.*$/, ''));
  try {
    const res = await fetch('/api/scan', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.report) throw new Error(data.error || S.error_generic);
    scansThisVisit += 1;
    history.replaceState(null, '', location.pathname);
    track('Scan', { ergebnis: data.report.grade.key });
    stop();
    await render(data.report);
  } catch (e) {
    stop();
    showError(e.message || S.error_generic);
    track('Scan-Fehler');
  } finally {
    if (btn) btn.disabled = false;
  }
}

document.querySelectorAll('[data-scanform]').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[name="url"]');
    document.querySelectorAll('[data-scanform] input[name="url"]').forEach((x) => { x.value = input.value; });
    runScan(input.value, form);
  });
});
document.querySelectorAll('[data-event]').forEach((a) => a.addEventListener('click', () => track(a.dataset.event)));

// Aufruf mit ?url=… (Formulare im Blog) oder geteilter Report im Hash
(async () => {
  const q = new URLSearchParams(location.search).get('url');
  if (q) {
    const input = hero && hero.querySelector('input[name="url"]');
    if (input) input.value = q;
    return runScan(q, hero && hero.querySelector('form'));
  }
  openShared();
})();
async function openShared() {
  const m = location.hash.match(/^#r=([\w-]+)$/);
  if (!m) return;
  try { await render(await unpack(m[1]), { shared: true }); track('Geteilter Report geöffnet'); } catch (e) { showError(S.error_generic); }
}
window.addEventListener('hashchange', openShared);

// ------------------------------------------------------------ „So funktioniert’s“: Schritte und Animation
const how = document.querySelector('[data-how]');
if (how) {
  how.classList.add('js');
  const steps = Array.from(how.querySelectorAll('.how-step'));
  const scenes = Array.from(how.querySelectorAll('.scene'));
  const dots = Array.from(how.querySelectorAll('.how-dots span'));
  const stage = how.querySelector('.stage');
  const visual = how.querySelector('.how-visual');
  let current = -1;
  const activate = (i) => {
    if (i === current) return;
    current = i;
    steps.forEach((s, k) => { s.classList.toggle('is-active', k === i); s.classList.toggle('is-done', k < i); });
    dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
    scenes.forEach((s, k) => { s.classList.remove('is-active'); if (k === i) { void s.offsetWidth; s.classList.add('is-active'); } });
  };
  const fit = () => { stage.style.setProperty('--s', Math.min(1, visual.clientWidth / 520, visual.clientHeight / 420)); };
  new ResizeObserver(fit).observe(visual);
  fit();
  const io = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e) => activate(Number(e.target.dataset.step)));
  }, { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach((s) => io.observe(s));
  how.querySelectorAll('[data-step-btn]').forEach((b) => b.addEventListener('click', () => activate(Number(b.dataset.stepBtn))));
  activate(0);
}
