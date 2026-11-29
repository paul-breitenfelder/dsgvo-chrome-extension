/**
 * Wird per chrome.scripting.executeScript({ world: 'MAIN', func: scanPage, args: [DB] })
 * in die zu prüfende Seite injiziert. Die Funktion wird serialisiert und muss daher
 * vollständig eigenständig sein – keine Referenzen auf Variablen außerhalb.
 * Rückgabewert muss strukturiert klonbar sein (keine Sets, Maps, DOM-Knoten).
 */
export async function scanPage(db) {
  const MULTI_TLDS = ['co.uk', 'org.uk', 'ac.uk', 'gov.uk', 'com.au', 'net.au', 'co.at', 'or.at', 'gv.at',
    'ac.at', 'co.nz', 'com.br', 'co.jp', 'com.tr', 'com.cn', 'co.za'];
  const baseDomain = (host) => {
    const h = String(host || '').toLowerCase().replace(/\.$/, '');
    if (!h || /^\d+(\.\d+){3}$/.test(h) || h.includes(':')) return h;
    const p = h.split('.');
    if (p.length <= 2) return h;
    const two = p.slice(-2).join('.');
    return MULTI_TLDS.includes(two) ? p.slice(-3).join('.') : two;
  };
  const q = (sel, root = document) => { try { return Array.from(root.querySelectorAll(sel)); } catch (e) { return []; } };
  const clean = (t) => String(t || '').replace(/\s+/g, ' ').trim();

  const pageHost = location.hostname;
  const pageBase = baseDomain(pageHost);
  const isHttps = location.protocol === 'https:';

  // ---------------------------------------------------------------- Ressourcen
  const map = new Map();
  const add = (raw, type) => {
    if (!raw || typeof raw !== 'string') return;
    let u;
    try { u = new URL(raw, location.href); } catch (e) { return; }
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return;
    u.hash = '';
    const key = u.href;
    let e = map.get(key);
    if (!e) { e = { url: key, host: u.hostname, path: u.pathname, protocol: u.protocol, types: [] }; map.set(key, e); }
    if (!e.types.includes(type)) e.types.push(type);
  };

  let timingCount = 0;
  try {
    const entries = performance.getEntriesByType('resource');
    timingCount = entries.length;
    entries.forEach((e) => add(e.name, e.initiatorType || 'other'));
  } catch (e) { /* ignore */ }
  q('script[src]').forEach((el) => add(el.src, 'script'));
  q('iframe[src], frame[src]').forEach((el) => add(el.src, 'iframe'));
  q('link[href]').forEach((el) => {
    const rel = String(el.getAttribute('rel') || '').toLowerCase();
    if (rel.includes('stylesheet')) add(el.href, 'css');
    else if (/preconnect|dns-prefetch/.test(rel)) add(el.href, 'preconnect');
    else if (/preload|modulepreload|prefetch|icon/.test(rel)) add(el.href, 'link');
  });
  q('img[src], video[src], audio[src], source[src], embed[src], track[src]').forEach((el) => add(el.currentSrc || el.src, 'media'));
  q('object[data]').forEach((el) => add(el.data, 'media'));

  const resources = Array.from(map.values()).map((r) => {
    const base = baseDomain(r.host);
    return { ...r, base, thirdParty: base !== pageBase, match: (r.host + r.path).toLowerCase() };
  });

  // ---------------------------------------------------------------- Inline-Skripte
  const JS_TYPES = ['', 'text/javascript', 'application/javascript', 'module', 'text/ecmascript', 'application/ecmascript'];
  let inline = '';
  q('script:not([src])').forEach((s) => {
    const t = String(s.getAttribute('type') || '').toLowerCase().trim();
    if (JS_TYPES.includes(t) && inline.length < 800000) inline += '\n' + String(s.textContent || '').slice(0, 100000);
  });
  const consentMode = /gtag\(\s*['"]consent['"]\s*,\s*['"]default['"]/.test(inline);
  const matomoNoCookies = /disableCookies|requireCookieConsent|requireConsent/.test(inline);
  const blocked = {
    scripts: q('script[type="text/plain"], script[type="text/x-cookie-consent"], script[data-cookieconsent][type]:not([type="text/javascript"])').length,
    iframes: q('iframe[data-src]:not([src]), iframe[data-cmp-src], iframe[data-usercentrics], [data-borlabs-cookie-content], [data-borlabs-cookie-content-blocker-id]').length,
  };

  // ---------------------------------------------------------------- Dienste
  const services = [];
  for (const s of db.services || []) {
    const hits = resources.filter((r) => (s.anyHost || r.thirdParty) && (s.patterns || []).some((p) => r.match.includes(p)));
    const inlineHit = (s.inline || []).some((p) => inline.includes(p));
    if (hits.length || inlineHit) {
      services.push({
        id: s.id,
        hitCount: hits.length,
        hits: hits.map((h) => h.url).slice(0, 15),
        hosts: Array.from(new Set(hits.map((h) => h.host))),
        types: Array.from(new Set(hits.flatMap((h) => h.types))),
        inlineOnly: hits.length === 0,
      });
    }
  }

  // ---------------------------------------------------------------- Consent-Tools
  const cmps = [];
  for (const c of db.cmps || []) {
    const via = [];
    if ((c.patterns || []).some((p) => resources.some((r) => r.match.includes(p)))) via.push('Skript');
    if ((c.selectors || []).some((sel) => { try { return !!document.querySelector(sel); } catch (e) { return false; } })) via.push('DOM');
    if ((c.globals || []).some((g) => { try { return typeof window[g] !== 'undefined'; } catch (e) { return false; } })) via.push('JS');
    if (via.length) cmps.push({ name: c.name, via });
  }
  let tcf = false;
  try { tcf = typeof window.__tcfapi === 'function'; } catch (e) { /* ignore */ }

  // ---------------------------------------------------------------- Banner-Heuristik
  const KW = /cookie|einwillig|zustimm|akzeptier|consent|datenschutz|privacy|tracking|dsgvo|gdpr/i;
  const REJECT = /ablehnen|nur\s+(die\s+)?(notwendige|essenzielle|essentielle|erforderliche|technisch)|verweigern|reject|decline|\bdeny\b|refuse|nicht\s+zustimmen|ohne\s+zustimmung|weiter\s+ohne|continue\s+without|necessary\s+only|only\s+necessary/i;
  const ACCEPT = /akzeptier|zustimm|alle\s+(erlauben|zulassen|annehmen|auswählen)|einverstanden|annehmen|accept|allow\s+all|\bagree\b|^\s*ok\s*$|verstanden|got\s+it/i;
  const SETTINGS = /einstellung|anpassen|individuell|präferenz|settings|customi[sz]e|preferences|mehr\s+optionen|auswahl/i;
  const isVisible = (el) => {
    try {
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return false;
      const cs = getComputedStyle(el);
      return cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity || '1') > 0.05;
    } catch (e) { return false; }
  };
  const btnText = (b) => clean(b.textContent || b.value || b.getAttribute('aria-label'));

  const roots = [document];
  const allEls = document.getElementsByTagName('*');
  for (let i = 0; i < allEls.length && i < 25000; i++) if (allEls[i].shadowRoot) roots.push(allEls[i].shadowRoot);

  const candSelectors = [
    '[id*="cookie" i]', '[class*="cookie" i]', '[id*="consent" i]', '[class*="consent" i]',
    '[id*="gdpr" i]', '[class*="gdpr" i]', '[id*="dsgvo" i]', '[class*="dsgvo" i]', '[id^="cmp" i]',
    '[role="dialog"]', '[role="alertdialog"]', '[aria-modal="true"]',
    ...(db.cmps || []).flatMap((c) => c.selectors || []),
  ];
  const banner = { visible: false, hasAccept: false, hasReject: false, hasSettings: false, buttons: [], text: '' };
  for (const root of roots) {
    const cands = new Set();
    candSelectors.forEach((sel) => q(sel, root).forEach((e) => cands.add(e)));
    if (root !== document) Array.from(root.children || []).forEach((e) => cands.add(e));
    for (const el of cands) {
      if (el === document.body || el === document.documentElement || !isVisible(el)) continue;
      const text = clean(el.textContent);
      if (text.length < 20 || text.length > 8000 || !KW.test(text)) continue;
      const btns = q('button, a, [role="button"], input[type="button"], input[type="submit"]', el)
        .filter(isVisible).map(btnText).filter((t) => t && t.length < 80);
      const acc = btns.some((t) => ACCEPT.test(t));
      const rej = btns.some((t) => REJECT.test(t));
      if (!acc && !rej) continue;
      banner.visible = true;
      banner.hasAccept = banner.hasAccept || acc;
      banner.hasReject = banner.hasReject || rej;
      banner.hasSettings = banner.hasSettings || btns.some((t) => SETTINGS.test(t));
      btns.forEach((t) => { if (!banner.buttons.includes(t) && banner.buttons.length < 10) banner.buttons.push(t); });
      if (!banner.text || text.length < banner.text.length) banner.text = text.slice(0, 280);
    }
  }

  // ---------------------------------------------------------------- Pflichtangaben
  // Nur der sichtbare Linktext zählt (bzw. aria-label bei reinen Icon-Links), nicht die URL
  const anchors = q('a[href]');
  const findLink = (re) => {
    const a = anchors.find((x) => re.test(clean(x.textContent) || clean(x.getAttribute('aria-label'))));
    return a ? { text: (clean(a.textContent) || clean(a.getAttribute('aria-label'))).slice(0, 80), href: a.href } : null;
  };
  const legal = {
    impressum: findLink(/impressum/i),
    datenschutz: findLink(/datenschutz/i),
  };

  // ---------------------------------------------------------------- Formulare
  const forms = q('form').map((f) => {
    let actionUrl = null;
    try { actionUrl = new URL(f.getAttribute('action') || location.href, location.href); } catch (e) { /* ignore */ }
    const fields = q('input, textarea, select', f).filter((i) => !['hidden', 'submit', 'button', 'reset', 'image', 'search'].includes(String(i.type || '').toLowerCase()));
    const txt = clean(f.textContent);
    return {
      action: actionUrl ? actionUrl.href : '',
      actionHost: actionUrl ? actionUrl.hostname : '',
      insecure: !!actionUrl && actionUrl.protocol === 'http:',
      thirdParty: !!actionUrl && baseDomain(actionUrl.hostname) !== pageBase,
      fieldCount: fields.length,
      hasEmail: fields.some((i) => i.type === 'email' || /mail/i.test(i.name || '')),
      hasPassword: fields.some((i) => i.type === 'password'),
      hasTextarea: fields.some((i) => i.tagName === 'TEXTAREA'),
      hasPrivacyHint: /datenschutz|privacy/i.test(txt) || q('a[href*="datenschutz" i], a[href*="privacy" i]', f).length > 0,
      label: clean(f.getAttribute('aria-label') || f.id || f.getAttribute('name') || '').slice(0, 60),
    };
  }).filter((f) => f.fieldCount > 0);

  // ---------------------------------------------------------------- Cookies & Speicher
  let cookies = [];
  try { cookies = document.cookie.split(';').map((s) => s.split('=')[0].trim()).filter(Boolean); } catch (e) { /* ignore */ }
  const keys = (getter) => { try { return Object.keys(getter()).slice(0, 300); } catch (e) { return []; } };
  const storage = { local: keys(() => localStorage), session: keys(() => sessionStorage) };

  // ---------------------------------------------------------------- HTTP-Header (Same-Origin-Request)
  let headers = null;
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    const res = await fetch(location.href, { method: 'GET', credentials: 'same-origin', cache: 'no-store', signal: ctrl.signal });
    clearTimeout(timer);
    const h = (n) => res.headers.get(n);
    headers = {
      status: res.status,
      hsts: h('strict-transport-security'),
      csp: h('content-security-policy'),
      referrerPolicy: h('referrer-policy'),
      xcto: h('x-content-type-options'),
      permissionsPolicy: h('permissions-policy'),
      xfo: h('x-frame-options'),
      server: h('server'),
      poweredBy: h('x-powered-by'),
    };
    try { res.body && res.body.cancel(); } catch (e) { /* ignore */ }
  } catch (e) {
    headers = { error: String((e && e.message) || e) };
  }
  const metaReferrer = (document.querySelector('meta[name="referrer"]') || {}).content || null;

  return {
    url: location.href,
    title: document.title,
    host: pageHost,
    base: pageBase,
    isHttps,
    timingCount,
    resources: resources.slice(0, 2000).map(({ match, ...r }) => r),
    services,
    cmps,
    tcf,
    banner,
    blocked,
    consentMode,
    matomoNoCookies,
    legal,
    forms,
    cookies,
    storage,
    headers,
    metaReferrer,
    timeOrigin: performance.timeOrigin, // eindeutig pro Seitenaufruf – erkennt Neuladen/Navigation
    scannedAt: new Date().toISOString(),
  };
}
