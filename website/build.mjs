// Baut die statische Seite nach dist/. Inhalte kommen aus content/ und werden im CMS unter /admin gepflegt.
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import matter from 'gray-matter';
import { marked } from 'marked';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const json = (f) => JSON.parse(readFileSync(f, 'utf8'));
const get = (obj, path) => path.split('.').reduce((o, p) => o?.[p], obj);
const need = (obj, keys, where) => { for (const k of keys) if (!String(get(obj, k) ?? '').trim()) throw new Error(`${where}: Feld "${k}" fehlt`); };
const md = (s) => marked.parse(s, { gfm: true });

const anbieter = json('content/impressum.json');
const allgemein = json('content/allgemein.json');
const landing = json('content/landing.json');
const kontakt = json('content/kontakt.json');
const blogSeite = json('content/blog-uebersicht.json');
const ds = matter(readFileSync('content/datenschutz.md', 'utf8'));
const agb = matter(readFileSync('content/agb.md', 'utf8'));
const ueber = matter(readFileSync('content/ueber-uns.md', 'utf8'));
need(anbieter, ['inhaber', 'strasse', 'plz_ort', 'email'], 'Anbieter');
need(allgemein, ['store_url', 'site_url', 'copyright'], 'Allgemein');
need(landing, ['hero.titel', 'hero.button', 'nutzen.titel', 'funktionen.titel', 'cta.titel', 'cta.bild', 'cta.bild_alt', 'seo.titel'], 'Landingpage');
need(kontakt, ['titel', 'text', 'button', 'danke_titel', 'fehler_titel'], 'Kontakt');
need(blogSeite, ['titel'], 'Blog-Übersicht');
need(ueber.data, ['titel'], 'Über');
if (ueber.data.bild) need(ueber.data, ['bild_alt'], 'Über');
need(agb.data, ['stand'], 'AGB');
const faqListe = (landing.faq?.fragen || []).filter((f) => String(f.frage ?? '').trim() && String(f.antwort ?? '').trim());
need(landing, ['faq.eyebrow', 'faq.titel'], 'Landingpage FAQ');
if (!faqListe.length) throw new Error('Landingpage FAQ: mindestens eine Frage mit Antwort nötig');
if (!/^https:\/\//.test(allgemein.store_url)) throw new Error('Allgemein: Store-Link muss mit https:// beginnen');
const SITE = allgemein.site_url.replace(/\/+$/, '');

// Google kürzt Titel ab etwa 60 Zeichen. Längere Titel brechen zudem in manchen Ansichten in zwei Zeilen um.
const warn = (msg) => console.warn('Hinweis:', msg);
if (landing.seo.titel.length > 60) warn(`Seitentitel der Landingpage hat ${landing.seo.titel.length} Zeichen (empfohlen: höchstens 60).`);

rmSync('dist', { recursive: true, force: true });
cpSync('site', 'dist', { recursive: true });
mkdirSync('dist/fonts', { recursive: true });
const fontDir = 'node_modules/@fontsource-variable/roboto/files/';
for (const f of ['roboto-latin-wght-normal.woff2', 'roboto-latin-ext-wght-normal.woff2']) cpSync(fontDir + f, 'dist/fonts/' + f);
const sv = 'node_modules/@sveltia/cms/dist/';
cpSync(sv + 'sveltia-cms.js', 'dist/admin/sveltia-cms.js');
cpSync(sv + 'chunks', 'dist/admin/chunks', { recursive: true, filter: (p) => !p.endsWith('.map') });

/* ---------- Gemeinsame Bausteine ---------- */

const LOGO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 4.5 5.5v5.8c0 4.6 3.1 8.8 7.5 10.2 4.4-1.4 7.5-5.6 7.5-10.2V5.5L12 2.5Z" fill="currentColor"/><path d="m8.6 12.2 2.4 2.4 4.6-4.8" fill="none" stroke="var(--on-accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const NAV = [['home', '/', 'Home'], ['doku', '/dokumentation', 'Dokumentation'], ['blog', '/blog', 'Blog'], ['ueber', '/ueber', 'Über'], ['kontakt', '/kontakt', 'Kontakt']];

const header = (active) => `<a class="skip" href="#inhalt">Zum Inhalt springen</a>
  <header class="top">
    <div class="wrap">
      <a class="brand" href="/">
        ${LOGO}
        <span class="brand-name">DSGVO-Scanner</span>
      </a>
      <input type="checkbox" id="nav-toggle" class="nav-input" aria-controls="hauptmenu">
      <nav class="main-nav" id="hauptmenu" aria-label="Hauptnavigation">
        ${NAV.map(([key, href, label]) => `<a href="${href}"${key === active ? ' aria-current="page"' : ''}>${label}</a>`).join('\n        ')}
      </nav>
      <a class="btn btn-sm" href="${esc(allgemein.store_url)}">${esc(landing.hero.button)}</a>
      <label for="nav-toggle" class="nav-burger"><span></span><span></span><span></span><span class="sr-only">Menü</span></label>
    </div>
  </header>`;

const footer = () => `<footer class="bottom">
    <div class="wrap">
      <div class="left">
        <input type="checkbox" id="theme-toggle" class="theme-input">
        <label for="theme-toggle" class="theme-toggle" title="Hell oder dunkel"><svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg><span class="sr-only">Farbschema umschalten</span></label>
        <span>${esc(allgemein.copyright)}</span>
      </div>
      <nav aria-label="Rechtliches"><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutz</a><a href="/agb">AGB &amp; Haftungsausschluss</a></nav>
    </div>
  </footer>`;

// Gemeinsamer Kopfbereich. Favicons: ICO und PNG für Google (Vielfaches von 48 px), SVG für Browser.
const head = (path, { bild } = {}) => [
  `<link rel="canonical" href="${SITE}${path}">`,
  '<link rel="icon" href="/favicon.ico" sizes="48x48">',
  '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
  '<link rel="icon" href="/favicon-192.png" type="image/png" sizes="192x192">',
  '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
  '<link rel="preload" href="/fonts/roboto-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>',
  '<link rel="stylesheet" href="/style.css">',
  '<meta property="og:site_name" content="DSGVO-Scanner">',
  '<meta property="og:locale" content="de_DE">',
  `<meta property="og:url" content="${SITE}${path}">`,
  bild && `<meta property="og:image" content="${SITE}${esc(bild)}">`,
].filter(Boolean).join('\n  ');

// Strukturierte Daten: eine Organisation, auf die alle Seiten per @id verweisen
const ORG_ID = () => `${SITE}/#organization`;
const organisation = () => ({
  '@context': 'https://schema.org', '@type': 'Organization', '@id': ORG_ID(), name: 'DSGVO-Scanner', url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: `${SITE}/favicon-192.png`, width: 192, height: 192 },
  email: anbieter.email, founder: { '@type': 'Person', name: anbieter.inhaber },
  sameAs: [allgemein.store_url, 'https://github.com/paul-breitenfelder/dsgvo-scanner-chrome-extension'],
});
const brotkrumen = (name, path) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Startseite', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name, item: `${SITE}${path}` },
  ],
});

const jsonld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

/* ---------- Platzhalter füllen ---------- */

const data = { ...allgemein, ...landing, stand: ds.data.stand ?? '', agb_stand: agb.data.stand ?? '', kontakt, blog: blogSeite, ueber: ueber.data };

// Zuerst {{werte}} in der Vorlage, danach die Blöcke. So können Blöcke (z. B. Artikeltexte) {{ }} enthalten.
const render = (tpl, where, blocks) => {
  let s = tpl.replace(/\{\{([a-z_.]+)\}\}/g, (_, p) => {
    const v = get(data, p);
    if (v === undefined) throw new Error(`${where}: Wert für {{${p}}} fehlt`);
    return esc(v);
  });
  for (const [k, v] of Object.entries(blocks)) {
    if (!s.includes(`<!--${k}-->`)) throw new Error(`${where}: Platzhalter ${k} fehlt`);
    s = s.split(`<!--${k}-->`).join(v);
  }
  return s;
};

const page = (file, { path, active, blocks = {}, bild }) => {
  const out = render(readFileSync(file, 'utf8'), file, { HEAD: head(path, { bild }), HEADER: header(active), FOOTER: footer(), ...blocks });
  writeFileSync(file, out);
};

/* ---------- Landingpage ---------- */

const ICONS = {
  nutzen: ["<svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M7.1 2.2a1 1 0 0 1 1.8 0l5.6 10.3a1 1 0 0 1-.9 1.5H2.4a1 1 0 0 1-.9-1.5Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M8 6.2v3.2M8 11.6v.1\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg>", "<svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M8 1.5 2.5 3.7v4c0 3.2 2.2 6 5.5 6.8 3.3-.8 5.5-3.6 5.5-6.8v-4L8 1.5Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></svg>", "<svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><rect x=\"3\" y=\"7\" width=\"10\" height=\"7\" rx=\"1.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M5.5 7V5a2.5 2.5 0 0 1 5 0v2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>"],
  funktionen: ["<svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 2.5v3h-3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "<svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><rect x=\"1.5\" y=\"9\" width=\"13\" height=\"5\" rx=\"1.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M4 11.5h4\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M1.5 4.5h13M1.5 2h9\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></svg>", "<svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M8 2.5v7.5M5 7l3 3 3-3M3 12.5h10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"],
};
const karten = (key) => (landing[key].karten || []).map((k, i) => `          <div class="card">
            <div class="icon">${ICONS[key][i % ICONS[key].length]}</div>
            <h3>${esc(k.titel)}</h3>
            <p>${esc(k.text)}</p>
          </div>`).join('\n');

/* ---------- Blog ---------- */

const datum = (d) => new Date(d).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const iso = (d) => new Date(d).toISOString().slice(0, 10);
const lesezeit = (text) => Math.max(1, Math.ceil(text.split(/\s+/).filter(Boolean).length / 200));

// Tags der Blogartikel, gleiche Liste wie im CMS (Feld „Tag“)
const TAGS = ['Basics', 'Analyse', 'Gesetze', 'DSGVO-Scanner'];
const tagPill = (p) => p.tag ? `<span class="tag">${esc(p.tag)}</span>` : '';

const posts = existsSync('content/blog') ? readdirSync('content/blog').filter((f) => f.endsWith('.md')).map((f) => {
  const slug = f.slice(0, -3).toLowerCase();
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw new Error(`Blog: Dateiname "${f}" darf nur a–z, 0–9 und Bindestriche enthalten`);
  const { data: d, content } = matter(readFileSync(`content/blog/${f}`, 'utf8'));
  need(d, ['titel', 'datum', 'beschreibung', 'bild', 'bild_alt'], `Blog „${slug}“`);
  if (d.tag && !TAGS.includes(d.tag)) throw new Error(`Blog „${slug}“: Tag „${d.tag}“ unbekannt (erlaubt: ${TAGS.join(', ')})`);
  if (Number.isNaN(new Date(d.datum).getTime())) throw new Error(`Blog „${slug}“: Datum ungültig`);
  return { slug, ...d, content, bildDa: existsSync('site' + d.bild) };
}).filter((p) => !p.entwurf).sort((a, b) => new Date(b.datum) - new Date(a.datum)) : [];

const fehlend = posts.filter((p) => !p.bildDa);
if (fehlend.length) warn(`${fehlend.length} Blogbild(er) fehlen noch, es wird ein Platzhalter gezeigt. Laden mit: npm run bilder`);

// Bild oder, solange es fehlt, eine ruhige Farbfläche
const bild = (p, cls, lazy = true) => p.bildDa
  ? `<img class="${cls}" src="${esc(p.bild)}" width="1600" height="900" alt="${esc(p.bild_alt)}"${lazy ? ' loading="lazy"' : ''} decoding="async">`
  : `<div class="${cls} ph" role="img" aria-label="${esc(p.bild_alt)}"></div>`;

// Kleine Symbole vor Datum, Autor und Lesezeit (16 px, Strichstärke wie die übrigen Icons)
const META_ICON = {
  datum: '<svg class="meta-icon" viewBox="0 0 16 16" aria-hidden="true"><rect x="2.25" y="3.25" width="11.5" height="10.5" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.25 6.5h11.5M5.5 1.75v3M10.5 1.75v3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  autor: '<svg class="meta-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="6.6" r="2.1" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M4.3 12.6c.8-1.6 2.1-2.4 3.7-2.4s2.9.8 3.7 2.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  zeit: '<svg class="meta-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 4.6V8l2.3 1.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
// Strukturierte Daten aus dem CMS (Block „Strukturierte Daten (Google)“), mit Vorgaben
const sd = (p) => p.strukturiert || {};
const autorVon = (p) => sd(p).autor || anbieter.inhaber;
// Auf Karten: Datum und Lesezeit; im Artikel zusätzlich der Autor
const meta = (p, { autor = false } = {}) => [
  `<span class="meta-item">${META_ICON.datum}<time datetime="${iso(p.datum)}">${datum(p.datum)}</time></span>`,
  autor ? `<span class="meta-item">${META_ICON.autor}<span>${esc(autorVon(p))}</span></span>` : '',
  `<span class="meta-item">${META_ICON.zeit}<span>${lesezeit(p.content)} Min. Lesezeit</span></span>`,
].filter(Boolean).join('');

const karte = (p, h = 'h2') => `<article class="post-card">
            <a href="/blog/${p.slug}">
              ${bild(p, 'post-img')}
              <div class="post-body">
                ${tagPill(p)}
                <p class="post-meta">${meta(p)}</p>
                <${h}>${esc(p.titel)}</${h}>
                <p>${esc(p.beschreibung)}</p>
              </div>
            </a>
          </article>`;

const credit = (p) => p.bild_credit
  ? `<figcaption>Foto: ${p.bild_quelle ? `<a href="${esc(p.bild_quelle)}" rel="noopener">${esc(p.bild_credit)}</a>` : esc(p.bild_credit)}${/unsplash\.com/.test(p.bild_quelle || '') ? ' auf Unsplash' : ''}</figcaption>`
  : '';

mkdirSync('dist/blog', { recursive: true });
const artikelTpl = readFileSync('templates/artikel.html', 'utf8');
for (const p of posts) {
  const andere = posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  const s = sd(p);
  const geaendert = s.geaendert || p.geaendert;
  if (geaendert && Number.isNaN(new Date(geaendert).getTime())) throw new Error(`Blog „${p.slug}“: Datum „Zuletzt aktualisiert“ ungültig`);
  const worte = p.content.split(/\s+/).filter(Boolean).length;
  const schlagwoerter = (Array.isArray(s.schlagwoerter) ? s.schlagwoerter : []).map(String).filter((x) => x.trim());
  const ld = jsonld({
    '@context': 'https://schema.org', '@type': ['BlogPosting', 'Article', 'TechArticle'].includes(s.typ) ? s.typ : 'BlogPosting',
    headline: p.titel, description: p.beschreibung,
    datePublished: iso(p.datum), dateModified: iso(geaendert || p.datum), inLanguage: 'de-DE',
    mainEntityOfPage: `${SITE}/blog/${p.slug}`, image: p.bildDa ? `${SITE}${p.bild}` : undefined,
    author: { '@type': 'Person', name: autorVon(p), url: s.autor_url || `${SITE}/ueber` },
    publisher: { '@type': 'Organization', '@id': ORG_ID(), name: 'DSGVO-Scanner', logo: { '@type': 'ImageObject', url: `${SITE}/favicon-192.png` } },
    articleSection: s.rubrik || p.tag || undefined,
    keywords: schlagwoerter.length ? schlagwoerter.join(', ') : undefined,
    wordCount: worte, timeRequired: `PT${lesezeit(p.content)}M`,
  }) + '\n  ' + jsonld({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
      { '@type': 'ListItem', position: 3, name: p.titel, item: `${SITE}/blog/${p.slug}` },
    ],
  });
  const out = render(artikelTpl, `Artikel ${p.slug}`, {
    TITEL: esc(p.titel),
    BESCHREIBUNG: esc(p.beschreibung),
    HEAD: head(`/blog/${p.slug}`, { bild: p.bildDa ? p.bild : null }) + '\n  ' + ld,
    HEADER: header('blog'),
    FOOTER: footer(),
    TAG: tagPill(p),
    H1: esc(p.titel),
    META: meta(p, { autor: true }),
    BILD: `<figure class="article-figure">${bild(p, 'article-img', false)}${credit(p)}</figure>`,
    TEXT: md(p.content),
    WEITERE: andere.map((x) => karte(x, 'h3')).join('\n          '),
  });
  writeFileSync(`dist/blog/${p.slug}.html`, out);
}

/* ---------- Seiten ---------- */

const lines = [anbieter.firma, anbieter.firma ? `Inhaber: ${anbieter.inhaber}` : anbieter.inhaber, anbieter.strasse, anbieter.plz_ort, anbieter.land].filter(Boolean).map(esc);
const mail = `<a href="mailto:${esc(anbieter.email)}">${esc(anbieter.email)}</a>`;

page('dist/index.html', {
  path: '/', active: 'home', bild: landing.cta.bild,
  blocks: {
    NUTZEN_KARTEN: karten('nutzen'),
    FUNKTIONEN_KARTEN: karten('funktionen'),
    BLOG_KARTEN: posts.slice(0, 3).map((p) => karte(p, 'h3')).join('\n          '),
    FAQ: faqListe.map((f) => `          <details class="faq-item">
            <summary>${esc(f.frage)}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>
            <p>${esc(f.antwort)}</p>
          </details>`).join('\n'),
    JSONLD: jsonld([
      organisation(),
      { '@context': 'https://schema.org', '@type': 'WebSite', name: 'DSGVO-Scanner', url: `${SITE}/`, inLanguage: 'de-DE', publisher: { '@id': ORG_ID() } },
      { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'DSGVO-Scanner', applicationCategory: 'BrowserApplication', operatingSystem: 'Chrome', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, url: allgemein.store_url, publisher: { '@id': ORG_ID() } },
      // FAQ: Google zeigt dafür keine Rich Results mehr, KI-Suchen lesen die Fragen und Antworten aber gut aus
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqListe.map((f) => ({ '@type': 'Question', name: f.frage, acceptedAnswer: { '@type': 'Answer', text: f.antwort } })) },
    ]),
  },
});
page('dist/blog.html', { path: '/blog', active: 'blog', blocks: { KARTEN: posts.map((p) => karte(p)).join('\n          '), JSONLD: jsonld(brotkrumen('Blog', '/blog')) } });
page('dist/ueber.html', {
  path: '/ueber', active: 'ueber', bild: ueber.data.bild || null,
  blocks: {
    // Foto ist optional: Ohne Bild im CMS entfällt es samt Bildunterschrift, og:image und JSON-LD-image.
    BILD: ueber.data.bild ? `<figure class="about-figure">
          <img src="${esc(ueber.data.bild)}" width="900" height="1200" alt="${esc(ueber.data.bild_alt)}" decoding="async">${ueber.data.bildunterschrift ? `
          <figcaption>${esc(ueber.data.bildunterschrift)}</figcaption>` : ''}
        </figure>` : '',
    TEXT: md(ueber.content),
    JSONLD: jsonld([{ '@context': 'https://schema.org', '@type': 'AboutPage', mainEntity: { '@type': 'Person', name: anbieter.inhaber, image: ueber.data.bild ? `${SITE}${ueber.data.bild}` : undefined } }, brotkrumen('Über', '/ueber')]),
  },
});
page('dist/dokumentation.html', {
  path: '/dokumentation', active: 'doku', bild: '/img/doku/popup-uebersicht.webp',
  blocks: {
    JSONLD: jsonld([{
      '@context': 'https://schema.org', '@type': 'TechArticle', headline: 'So arbeitet der DSGVO-Scanner',
      description: 'Was der DSGVO-Scanner prüft, wie er Befunde bewertet und auf welche Vorschriften aus DSGVO, TDDDG und DDG sich jede Prüfung stützt.',
      inLanguage: 'de-DE', mainEntityOfPage: `${SITE}/dokumentation`, image: `${SITE}/img/doku/popup-uebersicht.webp`,
      dateModified: '2026-12-05', author: { '@type': 'Person', name: anbieter.inhaber, url: `${SITE}/ueber` },
      publisher: { '@id': ORG_ID() }, about: { '@type': 'SoftwareApplication', name: 'DSGVO-Scanner', applicationCategory: 'BrowserApplication', operatingSystem: 'Chrome' },
    }, brotkrumen('Dokumentation', '/dokumentation')]),
  },
});
page('dist/kontakt.html', { path: '/kontakt', active: 'kontakt', blocks: { MAIL: mail, JSONLD: jsonld(brotkrumen('Kontakt', '/kontakt')) } });
page('dist/kontakt-gesendet.html', { path: '/kontakt-gesendet', active: 'kontakt' });
page('dist/kontakt-fehler.html', { path: '/kontakt-fehler', active: 'kontakt', blocks: { MAIL: mail } });
page('dist/impressum.html', {
  path: '/impressum',
  blocks: {
    ANSCHRIFT: `<address>\n        ${lines.join('<br>\n        ')}\n      </address>`,
    KONTAKT: [`<p>E-Mail: ${mail}</p>`, anbieter.telefon && `<p>Telefon: ${esc(anbieter.telefon)}</p>`].filter(Boolean).join('\n      '),
    UST: anbieter.ust_id ? `<h2>Umsatzsteuer-ID</h2>\n      <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: ${esc(anbieter.ust_id)}</p>` : '',
  },
});
page('dist/datenschutz.html', {
  path: '/datenschutz',
  blocks: { VERANTWORTLICHER: `<address>\n        ${[...lines, `E-Mail: ${mail}`].join('<br>\n        ')}\n      </address>`, INHALT: md(ds.content) },
});
page('dist/agb.html', { path: '/agb', blocks: { INHALT: md(agb.content) } });

// Sitemap für Suchmaschinen
const urls = ['/', '/dokumentation', '/blog', ...posts.map((p) => `/blog/${p.slug}`), '/ueber', '/kontakt'];
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('dist/robots.txt', `User-agent: *\nDisallow: /admin\nDisallow: /api\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`dist/ gebaut: ${readdirSync('dist').length} Einträge, ${posts.length} Blogartikel`);
