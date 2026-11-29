// Baut die statische Seite nach dist/. Texte kommen aus content/ und werden im CMS unter /admin gepflegt.
// Sprachen: /de /en /fr /es. Impressum und Datenschutz bleiben deutsch unter /impressum und /datenschutz.
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname } from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { DB } from './api/_lib/rules.js';

const SITE = 'https://dsgvo-scanner.online';
const LANGS = ['de', 'en', 'fr', 'es'];
const SLUGS = {
  de: { about: 'ueber-uns', contact: 'kontakt' },
  en: { about: 'about', contact: 'contact' },
  fr: { about: 'a-propos', contact: 'contact' },
  es: { about: 'sobre-nosotros', contact: 'contacto' },
};

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const json = (f) => JSON.parse(readFileSync(f, 'utf8'));
const need = (obj, keys, where) => { for (const k of keys) if (!String(k.split('.').reduce((o, p) => o?.[p], obj) ?? '').trim()) throw new Error(`${where}: Feld "${k}" fehlt`); };
const write = (file, s) => { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, s); };
const slugify = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fmt = (s, vars) => String(s).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');

const anbieter = json('content/impressum.json');
const allgemein = json('content/allgemein.json');
const T = Object.fromEntries(LANGS.map((l) => [l, { ...json(`content/i18n/${l}.json`), code: l }]));
const ds = matter(readFileSync('content/datenschutz.md', 'utf8'));
need(anbieter, ['inhaber', 'strasse', 'plz_ort', 'email'], 'Anbieter');
need(allgemein, ['store_url', 'copyright'], 'Allgemein');
if (!/^https:\/\//.test(allgemein.store_url)) throw new Error('Allgemein: Store-Link muss mit https:// beginnen');
for (const l of LANGS) need(T[l], ['nav.cta', 'home.title', 'home.button', 'scan.disclaimer', 'blog.cta_title'], `Texte ${l}`);

rmSync('dist', { recursive: true, force: true });
cpSync('site', 'dist', { recursive: true });
mkdirSync('dist/fonts', { recursive: true });
const fontDir = 'node_modules/@fontsource-variable/roboto/files/';
for (const f of ['roboto-latin-wght-normal.woff2', 'roboto-latin-ext-wght-normal.woff2']) cpSync(fontDir + f, 'dist/fonts/' + f);
const sv = 'node_modules/@sveltia/cms/dist/';
cpSync(sv + 'sveltia-cms.js', 'dist/admin/sveltia-cms.js');
cpSync(sv + 'chunks', 'dist/admin/chunks', { recursive: true, filter: (p) => !p.endsWith('.map') });

// ------------------------------------------------------------ Blog einlesen
const minutes = (md) => Math.max(2, Math.round(md.split(/\s+/).length / 200));
const posts = Object.fromEntries(LANGS.map((l) => [l, []]));
for (const l of LANGS) {
  const dir = `content/blog/${l}`;
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.md'))) {
    const { data, content } = matter(readFileSync(`${dir}/${f}`, 'utf8'));
    need(data, ['titel', 'beschreibung', 'kategorie', 'datum'], `Artikel ${l}/${f}`);
    if (data.entwurf) continue;
    const slug = f.replace(/\.md$/, '');
    posts[l].push({ ...data, slug, lang: l, key: data.key || slug, body: content, min: minutes(content), faq: data.faq || [], dienste: data.dienste || [],
      datum: new Date(data.datum).toISOString().slice(0, 10), aktualisiert: data.aktualisiert ? new Date(data.aktualisiert).toISOString().slice(0, 10) : null });
  }
  posts[l].sort((a, b) => b.datum.localeCompare(a.datum) || a.titel.localeCompare(b.titel));
}
const postUrl = (p) => `/${p.lang}/blog/${p.slug}`;
const listFor = (l) => (posts[l].length ? posts[l] : posts.de); // ohne Übersetzung: deutsche Artikel zeigen

// ------------------------------------------------------------ Bausteine
const ICON = {
  logo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 4.5 5.5v5.8c0 4.6 3.1 8.8 7.5 10.2 4.4-1.4 7.5-5.6 7.5-10.2V5.5L12 2.5Z" fill="currentColor"/><path d="m8.6 12.2 2.4 2.4 4.6-4.8" fill="none" stroke="var(--on-accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  ext: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 2.5h2.2v1.3a1.3 1.3 0 0 0 2.6 0V2.5H13v4h-1.3a1.3 1.3 0 0 0 0 2.6H13v4.4H8.8v-1.3a1.3 1.3 0 0 0-2.6 0v1.3H2.5V9.1h1.3a1.3 1.3 0 0 0 0-2.6H2.5v-4H6Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
  globe: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1.75 8h12.5M8 1.75c1.8 1.9 2.6 4 2.6 6.25S9.8 12.35 8 14.25M8 1.75C6.2 3.65 5.4 5.75 5.4 8s.8 4.35 2.6 6.25" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
  search: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m10.4 10.4 3.1 3.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  chev: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  mail: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.75" y="3.25" width="12.5" height="9.5" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="m2.5 4.5 5.5 4 5.5-4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
  bug: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 4.8v3.6M8 10.8v.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  chat: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 13.5V4a1.5 1.5 0 0 1 1.5-1.5h8A1.5 1.5 0 0 1 13.5 4v6A1.5 1.5 0 0 1 12 11.5H5Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
  sun: '<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  moon: '<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
};
const page = { home: (l) => `/${l}`, about: (l) => `/${l}/${SLUGS[l].about}`, contact: (l) => `/${l}/${SLUGS[l].contact}`, blog: (l) => `/${l}/blog` };

function plausible() {
  if (!allgemein.plausible_domain) return '';
  return `\n  <script defer data-domain="${esc(allgemein.plausible_domain)}" src="https://plausible.io/js/script.tagged-events.js"></script>`;
}

// alternates: { de: '/de/…', en: '/en/…' } für hreflang
function layout({ l, title, description, path, active, body, alternates = null, noindex = false, jsonld = [], scripts = '' }) {
  const t = T[l];
  const alt = alternates || Object.fromEntries(LANGS.map((x) => [x, path.replace(`/${l}`, `/${x}`)]));
  const hreflang = Object.entries(alt).map(([x, p]) => `  <link rel="alternate" hreflang="${x}" href="${SITE}${p}">`).join('\n')
    + (alt.de ? `\n  <link rel="alternate" hreflang="x-default" href="${SITE}${alt.de}">` : '');
  const nav = ['home', 'about', 'blog', 'contact'].map((k) => `<a href="${page[k](l)}"${active === k ? ' aria-current="page"' : ''}>${esc(t.nav[k])}</a>`).join('');
  const langMenu = LANGS.map((x) => `<a href="${alt[x] || page.home(x)}" lang="${x}" hreflang="${x}"${x === l ? ' aria-current="true"' : ''}>${esc(T[x].name)}</a>`).join('');
  return `<!doctype html>
<html lang="${l}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  ${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${path}">`}
${noindex ? '' : hreflang}
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${SITE}${path}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="${SITE}/img/laptop-mockup.jpg">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/fonts/roboto-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/style.css">${plausible()}${scripts}
${jsonld.map((j) => `  <script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>
  <a class="skip" href="#inhalt">${esc(t.skip)}</a>
  <header class="top">
    <div class="wrap">
      <a class="brand" href="${page.home(l)}">${ICON.logo}DSGVO-Scanner</a>
      <nav class="mainnav" aria-label="${esc(t.nav.label)}">${nav}</nav>
      <a class="btn btn-sm nav-cta plausible-event-name=Erweiterung" href="${esc(allgemein.store_url)}">${ICON.ext}<span>${esc(t.nav.cta)}</span></a>
    </div>
  </header>

  <main id="inhalt">
${body}
  </main>

  <footer class="bottom">
    <div class="wrap">
      <div class="left">
        <input type="checkbox" id="theme-toggle" class="theme-input">
        <label for="theme-toggle" class="theme-toggle" title="${esc(t.footer.theme)}">${ICON.sun}${ICON.moon}<span class="sr-only">${esc(t.footer.theme)}</span></label>
        <details class="langmenu">
          <summary>${ICON.globe}<span class="sr-only">${esc(t.footer.language)}: </span>${esc(t.name)}${ICON.chev}</summary>
          <div class="langlist">${langMenu}</div>
        </details>
      </div>
      <p class="copy">${esc(allgemein.copyright)}</p>
      <nav class="legalnav" aria-label="${esc(t.footer.legal)}"><a href="/impressum" hreflang="de">${esc(t.footer.imprint)}</a><a href="/datenschutz" hreflang="de">${esc(t.footer.privacy)}</a></nav>
    </div>
  </footer>
</body>
</html>
`;
}

const scanForm = (t, cls = '') => `<form class="scanform ${cls}" action="${page.home(t.code)}" method="get" data-scanform>
          <label class="scanfield">${ICON.globe}<span class="sr-only">${esc(t.home.field_label)}</span>
            <input type="text" name="url" inputmode="url" autocomplete="url" spellcheck="false" placeholder="deine-website.de" required>
          </label>
          <button class="btn btn-lg" type="submit">${ICON.search}<span>${esc(t.home.button)}</span></button>
        </form>`;

const card = (p, t) => `<a class="postcard" href="${postUrl(p)}" hreflang="${p.lang}">${p.bild ? `<img src="${esc(p.bild)}" alt="" width="640" height="360" loading="lazy" decoding="async">` : ''}
          <span class="kat">${esc(p.kategorie)}</span>
          <span class="pt">${esc(p.titel)}</span>
          <span class="pd">${esc(p.beschreibung)}</span>
          <span class="pm">${fmt(t.blog.min, { n: p.min })}</span>
        </a>`;

// Beispiel-Ergebnis fürs CTA-Panel (rein dekorativ)
const exampleWidget = (t) => `<div class="example" aria-hidden="true">
          <div class="ex-head">
            <div class="ring ring-sm good"><svg viewBox="0 0 64 64"><circle class="ring-bg" cx="32" cy="32" r="27"/><circle class="ring-fg ring-88" cx="32" cy="32" r="27"/></svg><span>88</span></div>
            <div><p class="ex-eyebrow">${esc(t.blog.example)} · deine-website.de</p><p class="ex-grade">${esc(t.scan.grades.good.label)}</p></div>
          </div>
          <div class="stats stats-sm">
            <div class="stat critical"><b>0</b><span>${esc(t.scan.counts.critical)}</span></div>
            <div class="stat warning"><b>1</b><span>${esc(t.scan.counts.warning)}</span></div>
            <div class="stat info"><b>2</b><span>${esc(t.scan.counts.info)}</span></div>
            <div class="stat ok"><b>11</b><span>${esc(t.scan.counts.ok)}</span></div>
          </div>
          <ul class="ex-list">${t.blog.example_items.map((x, i) => `<li><span class="dot ${i === 2 ? 'warning' : 'ok'}"></span>${esc(x)}</li>`).join('')}</ul>
        </div>`;

const ctaPanel = (t, narrow = false) => `<section class="ctapanel-wrap${narrow ? ' ctapanel-narrow' : ''}">
    <div class="wrap">
      <div class="ctapanel mesh">
        <div class="cp-text">
          <h2>${esc(t.blog.cta_title)}</h2>
          <p class="lead">${esc(t.blog.cta_text)}</p>
          ${scanForm(t, 'scanform-md', page.home(t.lang))}
          <p class="cp-note">${esc(t.blog.cta_note)}</p>
        </div>
        ${exampleWidget(t)}
      </div>
    </div>
  </section>`;

// ------------------------------------------------------------ Seiten je Sprache
const sitemap = [];
const addMap = (alternates, lastmod) => sitemap.push({ alternates, lastmod });
const today = new Date().toISOString().slice(0, 10);
const appScript = '\n  <script type="module" src="/app.js"></script>';
const homeAlt = Object.fromEntries(LANGS.map((x) => [x, page.home(x)]));
const aboutAlt = Object.fromEntries(LANGS.map((x) => [x, page.about(x)]));
const contactAlt = Object.fromEntries(LANGS.map((x) => [x, page.contact(x)]));
const blogAlt = Object.fromEntries(LANGS.map((x) => [x, page.blog(x)]));
const SERVICE_NAME = Object.fromEntries(DB.services.map((s) => [s.id, s.name]));
const articleIndex = Object.fromEntries(LANGS.map((l) => [l, listFor(l).flatMap((p) => p.dienste.map((d) => [d, { titel: p.titel, url: postUrl(p), name: SERVICE_NAME[d] || d }]))]));

for (const l of LANGS) {
  const t = T[l];
  const h = t.home;
  const latest = listFor(l).slice(0, 3);
  const i18nData = { lang: l, scan: t.scan, storeUrl: allgemein.store_url, articles: Object.fromEntries(articleIndex[l]), langNote: l !== 'de' };

  // Startseite = Online-Scanner
  write(`dist/${l}/index.html`, layout({
    l, title: h.seo_title, description: h.seo_description, path: page.home(l), active: 'home', alternates: homeAlt, scripts: appScript,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'DSGVO-Scanner', url: `${SITE}${page.home(l)}`, applicationCategory: 'SecurityApplication', operatingSystem: 'Web, Chrome', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, inLanguage: l }],
    body: `  <section class="scanhero mesh" data-hero>
    <div class="wrap narrow center">
      <p class="pill">${esc(h.eyebrow)}</p>
      <h1>${esc(h.title)}</h1>
      <p class="lead">${esc(h.lead)}</p>
      ${scanForm(t, 'scanform-lg')}
      <p class="note">${esc(h.note)}</p>
      <ul class="chips">${h.chips.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
      <noscript><p class="note">${esc(t.scan.noscript)}</p></noscript>
    </div>
  </section>

  <section class="results" data-results hidden aria-live="polite"></section>
  <script type="application/json" id="i18n">${JSON.stringify(i18nData).replace(/</g, '\\u003c')}</script>

  <section class="howto" data-info data-how>
    <div class="wrap">
      <p class="eyebrow center">${esc(h.steps_eyebrow)}</p>
      <h2 class="center">${esc(h.steps_title)}</h2>
      <div class="how">
        <ol class="how-steps">${h.steps.map((s, i) => `
          <li class="how-step${i === 0 ? ' is-active' : ''}" data-step="${i}">
            <button type="button" class="how-card" data-step-btn="${i}">
              <span class="eyebrow">${esc(fmt(h.step_label, { n: i + 1 }))}</span>
              <span class="how-title">${esc(s.title)}</span>
              <span class="how-text">${esc(s.text)}</span>
            </button>${i < h.steps.length - 1 ? `
            <svg class="how-line" viewBox="0 0 40 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M20 0 C 20 30, 20 30, 20 50 S 20 70, 20 100"/></svg>` : ''}
          </li>`).join('')}
        </ol>
        <div class="how-visual mesh" aria-hidden="true">
          <div class="stage">
            <div class="scene scene-1 is-active">
              <div class="v-search">${ICON.globe}<span class="v-type"><span class="typing">deine-website.de</span><span class="caret"></span></span><span class="v-btn">${esc(h.visual_button)}</span></div>
              <div class="v-bar"><span></span></div>
              <p class="v-note">${esc(h.visual_loading)}</p>
            </div>
            <div class="scene scene-2">
              <div class="v-report">
                <div class="v-head"><svg viewBox="0 0 64 64"><circle class="ring-bg" cx="32" cy="32" r="27"/><circle class="v-ring" cx="32" cy="32" r="27"/></svg><div><p class="v-host">deine-website.de</p><p class="v-grade">${esc(h.visual_grade)}</p></div></div>
                ${h.visual_rows.map((r, i) => `<p class="v-row"><span class="dot ${['critical', 'critical', 'warning', 'ok'][i]}"></span>${esc(r)}</p>`).join('')}
              </div>
            </div>
            <div class="scene scene-3">
              <span class="v-send">${esc(h.visual_share)}</span>
              <svg class="v-plane" viewBox="0 0 24 24"><path d="M2.5 11.2 21 3.5l-4.6 17-5.2-6.1-4.9 3.6 1.1-5.5Z" fill="currentColor"/><path d="m11.2 14.4 9.8-10.9" stroke="var(--surface)" stroke-width="1.2"/></svg>
              <div class="v-team">${['AK', 'MS', 'JL', 'TB'].map((n) => `<span>${n}</span>`).join('')}</div>
              <p class="v-teamlabel">${esc(h.visual_team)}</p>
            </div>
          </div>
          <div class="how-dots">${h.steps.map((_, i) => `<span${i === 0 ? ' class="is-active"' : ''}></span>`).join('')}</div>
        </div>
      </div>
    </div>
  </section>

  <section class="extband-wrap">
    <div class="wrap">
      <div class="extband">
        <div>
          <p class="eyebrow">${esc(h.ext_eyebrow)}</p>
          <h2>${esc(h.ext_title)}</h2>
          <p class="lead">${esc(h.ext_text)}</p>
          <a class="btn plausible-event-name=Erweiterung" href="${esc(allgemein.store_url)}">${ICON.ext}<span>${esc(t.nav.cta)}</span></a>
        </div>
        <img src="/img/laptop-mockup.jpg" width="1600" height="1068" loading="lazy" decoding="async" alt="${esc(h.ext_img_alt)}">
      </div>
    </div>
  </section>

  <section class="latest">
    <div class="wrap">
      <div class="row-head"><h2>${esc(h.blog_title)}</h2><a href="${page.blog(l)}">${esc(h.blog_all)} →</a></div>
      <div class="grid">${latest.map((p) => card(p, t)).join('')}</div>
    </div>
  </section>`,
  }));
  addMap(homeAlt, today);

  // Über uns
  const a = t.about;
  write(`dist/${l}/${SLUGS[l].about}.html`, layout({
    l, title: a.seo_title, description: a.seo_description, path: page.about(l), active: 'about', alternates: aboutAlt,
    body: `  <section class="pagehead">
    <div class="wrap about">
      <div>
        <p class="eyebrow">${esc(a.eyebrow)}</p>
        <h1>${esc(a.title)}</h1>
        ${a.text.map((p) => `<p class="lead">${esc(p)}</p>`).join('\n        ')}
      </div>
      ${allgemein.portrait ? `<img class="portrait" src="${esc(allgemein.portrait)}" width="720" height="800" alt="${esc(a.photo_alt)}">` : ''}
    </div>
  </section>
  <section class="tight">
    <div class="wrap"><div class="grid">${a.cards.map((c) => `<div class="card"><h2 class="h3">${esc(c.title)}</h2><p>${esc(c.text)}</p></div>`).join('')}</div></div>
  </section>
  <section class="tight">
    <div class="wrap"><div class="band"><div><h2>${esc(a.cta_title)}</h2><p>${esc(a.cta_text)}</p></div><a class="btn btn-ghost" href="${esc(allgemein.webwing_url)}">${esc(a.cta_button)}</a></div></div>
  </section>`,
  }));
  addMap(aboutAlt, today);

  // Kontakt
  const k = t.contact;
  const kc = [
    { icon: ICON.mail, href: `mailto:${anbieter.email}`, ...k.email, link: anbieter.email },
    { icon: ICON.bug, href: `${allgemein.github_url}/issues`, ...k.bug },
    { icon: ICON.chat, href: allgemein.webwing_url, ...k.project },
  ];
  write(`dist/${l}/${SLUGS[l].contact}.html`, layout({
    l, title: k.seo_title, description: k.seo_description, path: page.contact(l), active: 'contact', alternates: contactAlt,
    body: `  <section class="pagehead">
    <div class="wrap">
      <p class="eyebrow">${esc(k.eyebrow)}</p>
      <h1>${esc(k.title)}</h1>
      <p class="lead">${esc(k.lead)}</p>
      <div class="grid contact">${kc.map((c) => `<a class="card linkcard" href="${esc(c.href)}"><span class="icon">${c.icon}</span><span class="h3">${esc(c.title)}</span><span class="muted">${esc(c.text)}</span><span class="more">${esc(c.link)}</span></a>`).join('')}</div>
    </div>
  </section>`,
  }));
  addMap(contactAlt, today);

  // Blogübersicht
  const b = t.blog;
  const list = listFor(l);
  const cats = Array.from(new Set(list.map((p) => p.kategorie))).sort();
  write(`dist/${l}/blog.html`, layout({
    l, title: b.seo_title, description: b.seo_description, path: page.blog(l), active: 'blog', alternates: blogAlt,
    body: `  <section class="pagehead">
    <div class="wrap">
      <p class="eyebrow">${esc(b.eyebrow)}</p>
      <h1>${esc(b.title)}</h1>
      <p class="lead">${esc(b.lead)}</p>
      ${!posts[l].length ? `<p class="langnote">${esc(b.only_german)}</p>` : ''}
      <nav class="cats" aria-label="${esc(b.categories)}"><a href="#alle" aria-current="true">${esc(b.all)}</a>${cats.map((c) => `<a href="#${slugify(c)}">${esc(c)}</a>`).join('')}</nav>
    </div>
  </section>
  <section class="tight bloglist" id="alle">
    <div class="wrap">
      ${cats.map((c) => `<h2 class="cathead" id="${slugify(c)}">${esc(c)}</h2>
      <div class="grid">${list.filter((p) => p.kategorie === c).map((p) => card(p, t)).join('')}</div>`).join('\n      ')}
    </div>
  </section>
${ctaPanel(t)}`,
  }));
  addMap(blogAlt, today);

  // Artikel
  for (const p of posts[l]) {
    const alts = Object.fromEntries(LANGS.flatMap((x) => posts[x].filter((q) => q.key === p.key).map((q) => [x, postUrl(q)])));
    const date = new Intl.DateTimeFormat(l, { dateStyle: 'long' }).format(new Date(p.datum));
    const faq = p.faq.length ? `<h2 id="faq">${esc(b.faq_title)}</h2>
      <div class="faq">${p.faq.map((q, i) => `<details${i === 0 ? ' open' : ''}><summary><span>${esc(q.frage)}</span>${ICON.chev}</summary><div class="faq-a">${marked.parse(String(q.antwort))}</div></details>`).join('')}</div>` : '';
    const jsonld = [
      { '@context': 'https://schema.org', '@type': 'Article', headline: p.titel, description: p.beschreibung, datePublished: p.datum, dateModified: p.aktualisiert || p.datum, inLanguage: l,
        author: { '@type': 'Person', name: 'Paul Breitenfelder' }, publisher: { '@type': 'Organization', name: 'DSGVO-Scanner', url: SITE }, mainEntityOfPage: `${SITE}${postUrl(p)}` },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Blog', item: `${SITE}${page.blog(l)}` },
        { '@type': 'ListItem', position: 2, name: p.titel, item: `${SITE}${postUrl(p)}` }] },
    ];
    if (p.faq.length) jsonld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map((q) => ({ '@type': 'Question', name: q.frage, acceptedAnswer: { '@type': 'Answer', text: String(q.antwort) } })) });
    write(`dist${postUrl(p)}.html`, layout({
      l, title: `${p.titel} · DSGVO-Scanner`, description: p.beschreibung, path: postUrl(p), active: 'blog', alternates: alts, jsonld,
      body: `  <article class="article">
    <div class="wrap narrow">
      <nav class="crumbs" aria-label="${esc(b.breadcrumb)}"><a href="${page.blog(l)}">Blog</a> / ${esc(p.kategorie)}</nav>
      <h1>${esc(p.titel)}</h1>
      <p class="meta">Paul Breitenfelder · <time datetime="${p.datum}">${esc(date)}</time> · ${fmt(b.min, { n: p.min })}</p>
      ${p.kurz ? `<div class="tldr"><p class="tldr-label">${esc(b.tldr)}</p><p>${esc(p.kurz)}</p></div>` : ''}
      <div class="prose">
${marked.parse(p.body, { gfm: true })}
      </div>
      ${faq}
      <p class="disclaimer">${esc(b.disclaimer)}</p>
    </div>
  </article>
${ctaPanel(t, true)}`,
    }));
    addMap(alts, p.aktualisiert || p.datum);
  }
}

// ------------------------------------------------------------ Rechtstexte (deutsch)
const lines = [anbieter.firma, anbieter.firma ? `Inhaber: ${anbieter.inhaber}` : anbieter.inhaber, anbieter.strasse, anbieter.plz_ort, anbieter.land].filter(Boolean).map(esc);
const mail = `<a href="mailto:${esc(anbieter.email)}">${esc(anbieter.email)}</a>`;
const legal = (path, title, inner) => layout({ l: 'de', title: `${title} · DSGVO-Scanner`, description: title, path, active: null, noindex: true, alternates: { de: path },
  body: `  <section class="legal"><div class="wrap">\n${inner}\n  </div></section>` });
write('dist/impressum.html', legal('/impressum', 'Impressum', `      <h1>Impressum</h1>
      <h2>Angaben gemäß § 5 DDG</h2>
      <address>\n        ${lines.join('<br>\n        ')}\n      </address>
      <h2>Kontakt</h2>
      ${[`<p>E-Mail: ${mail}</p>`, anbieter.telefon && `<p>Telefon: ${esc(anbieter.telefon)}</p>`].filter(Boolean).join('\n      ')}
      ${anbieter.ust_id ? `<h2>Umsatzsteuer-ID</h2>\n      <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: ${esc(anbieter.ust_id)}</p>` : ''}
      <h2>Verbraucherstreitbeilegung</h2>
      <p>Ich bin nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>`));
write('dist/datenschutz.html', legal('/datenschutz', 'Datenschutzerklärung', `      <h1>Datenschutzerklärung</h1>
      <p class="stand">Stand: ${esc(ds.data.stand ?? '')}</p>
      <h2>1. Verantwortlicher</h2>
      <address>\n        ${[...lines, `E-Mail: ${mail}`].join('<br>\n        ')}\n      </address>
${marked.parse(ds.content, { gfm: true })}`));

// ------------------------------------------------------------ Sitemap und robots.txt
const urlXml = ({ alternates, lastmod }) => Object.values(alternates).map((p) => `  <url>
    <loc>${SITE}${p}</loc>
    <lastmod>${lastmod}</lastmod>
${Object.entries(alternates).map(([x, q]) => `    <xhtml:link rel="alternate" hreflang="${x}" href="${SITE}${q}"/>`).join('\n')}
  </url>`).join('\n');
write('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemap.map(urlXml).join('\n')}
</urlset>
`);
write('dist/robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`dist/ gebaut: ${LANGS.length} Sprachen, ${LANGS.map((l) => `${l}: ${posts[l].length} Artikel`).join(', ')}, ${sitemap.reduce((n, s) => n + Object.keys(s.alternates).length, 0)} URLs in der Sitemap`);
