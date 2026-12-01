// Baut die statische Seite nach dist/. Inhalte kommen aus content/ und werden im CMS unter /admin gepflegt.
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import matter from 'gray-matter';
import { marked } from 'marked';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const json = (f) => JSON.parse(readFileSync(f, 'utf8'));
const need = (obj, keys, where) => { for (const k of keys) if (!String(k.split('.').reduce((o, p) => o?.[p], obj) ?? '').trim()) throw new Error(`${where}: Feld "${k}" fehlt`); };

const anbieter = json('content/impressum.json');
const allgemein = json('content/allgemein.json');
const landing = json('content/landing.json');
const ds = matter(readFileSync('content/datenschutz.md', 'utf8'));
need(anbieter, ['inhaber', 'strasse', 'plz_ort', 'email'], 'Anbieter');
need(allgemein, ['store_url', 'copyright'], 'Allgemein');
need(landing, ['hero.titel', 'hero.button', 'nutzen.titel', 'funktionen.titel', 'cta.titel', 'cta.bild', 'cta.bild_alt'], 'Landingpage');
if (!/^https:\/\//.test(allgemein.store_url)) throw new Error('Allgemein: Store-Link muss mit https:// beginnen');

// Google Analytics: nur aktiv, wenn eine Mess-ID eingetragen ist. Dann muss die Datenschutzerklärung GA beschreiben
// (Textvorlage: content/vorlagen/datenschutz-google-analytics.md).
const gaId = String(allgemein.ga_id ?? '').trim();
if (gaId && !/^G-[A-Z0-9]+$/.test(gaId)) throw new Error('Allgemein: Google-Analytics-Mess-ID muss wie „G-XXXXXXXXXX“ aussehen');
if (gaId && !/Google Analytics/.test(ds.content)) throw new Error('Datenschutz: Google Analytics ist eingetragen, aber nicht in der Datenschutzerklärung beschrieben. Abschnitt aus content/vorlagen/datenschutz-google-analytics.md übernehmen.');

// Store-Links mit UTM-Parametern. Der Chrome Web Store reicht utm_source/medium/campaign an seine
// Google-Analytics-Property weiter; so lassen sich Installationen der Website und dem Button zuordnen.
const storeLink = (pos) => {
  const u = new URL(allgemein.store_url);
  u.searchParams.set('utm_source', 'website');
  u.searchParams.set('utm_medium', 'landingpage');
  u.searchParams.set('utm_campaign', pos);
  return u.toString();
};

rmSync('dist', { recursive: true, force: true });
cpSync('site', 'dist', { recursive: true });
mkdirSync('dist/fonts', { recursive: true });
const fontDir = 'node_modules/@fontsource-variable/roboto/files/';
for (const f of ['roboto-latin-wght-normal.woff2', 'roboto-latin-ext-wght-normal.woff2']) cpSync(fontDir + f, 'dist/fonts/' + f);
const sv = 'node_modules/@sveltia/cms/dist/';
cpSync(sv + 'sveltia-cms.js', 'dist/admin/sveltia-cms.js');
cpSync(sv + 'chunks', 'dist/admin/chunks', { recursive: true, filter: (p) => !p.endsWith('.map') });

// Symbole der Karten, in fester Reihenfolge
const ICONS = {
  nutzen: ["<svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M1.5 8s2.4-4.5 6.5-4.5S14.5 8 14.5 8 12.1 12.5 8 12.5 1.5 8 1.5 8Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><circle cx=\"8\" cy=\"8\" r=\"2\" fill=\"currentColor\"/></svg>", "<svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M8 1.5 2.5 3.7v4c0 3.2 2.2 6 5.5 6.8 3.3-.8 5.5-3.6 5.5-6.8v-4L8 1.5Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></svg>", "<svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><rect x=\"3\" y=\"7\" width=\"10\" height=\"7\" rx=\"1.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M5.5 7V5a2.5 2.5 0 0 1 5 0v2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>"],
  funktionen: ["<svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 2.5v3h-3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "<svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><rect x=\"1.5\" y=\"9\" width=\"13\" height=\"5\" rx=\"1.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M4 11.5h4\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M1.5 4.5h13M1.5 2h9\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></svg>", "<svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M8 2.5v7.5M5 7l3 3 3-3M3 12.5h10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"],
};
const karten = (key) => (landing[key].karten || []).map((k, i) => `          <div class="card">
            <div class="icon">${ICONS[key][i % ICONS[key].length]}</div>
            <h3>${esc(k.titel)}</h3>
            <p>${esc(k.text)}</p>
          </div>`).join('\n');

// Anbieterdaten
const lines = [anbieter.firma, anbieter.firma ? `Inhaber: ${anbieter.inhaber}` : anbieter.inhaber, anbieter.strasse, anbieter.plz_ort, anbieter.land].filter(Boolean).map(esc);
const mail = `<a href="mailto:${esc(anbieter.email)}">${esc(anbieter.email)}</a>`;

const data = { ...allgemein, ...landing, stand: ds.data.stand ?? '', store_link: { header: storeLink('header'), hero: storeLink('hero'), cta: storeLink('cta') } };
const lookup = (path) => path.split('.').reduce((o, p) => o?.[p], data);

const fill = (file, blocks = {}) => {
  let s = readFileSync(file, 'utf8');
  for (const [k, v] of Object.entries(blocks)) {
    if (!s.includes(`<!--${k}-->`)) throw new Error(`${file}: Platzhalter ${k} fehlt`);
    s = s.replace(`<!--${k}-->`, v);
  }
  s = s.replace(/\{\{([a-z_.]+)\}\}/g, (_, p) => {
    const v = lookup(p);
    if (v === undefined) throw new Error(`${file}: Wert für {{${p}}} fehlt`);
    return esc(v);
  });
  writeFileSync(file, s);
};

fill('dist/index.html', { NUTZEN_KARTEN: karten('nutzen'), FUNKTIONEN_KARTEN: karten('funktionen') });
fill('dist/impressum.html', {
  ANSCHRIFT: `<address>\n        ${lines.join('<br>\n        ')}\n      </address>`,
  KONTAKT: [`<p>E-Mail: ${mail}</p>`, anbieter.telefon && `<p>Telefon: ${esc(anbieter.telefon)}</p>`].filter(Boolean).join('\n      '),
  UST: anbieter.ust_id ? `<h2>Umsatzsteuer-ID</h2>\n      <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: ${esc(anbieter.ust_id)}</p>` : '',
});
fill('dist/datenschutz.html', {
  VERANTWORTLICHER: `<address>\n        ${[...lines, `E-Mail: ${mail}`].join('<br>\n        ')}\n      </address>`,
  INHALT: marked.parse(ds.content, { gfm: true }),
});
// Einwilligungsbanner und GA-Skript nur bei eingetragener Mess-ID
const CONSENT = `  <div id="consent" class="consent" role="dialog" aria-label="Einwilligung in Google Analytics" hidden>
    <p>Darf ich mit Google Analytics messen, wie diese Seite genutzt wird? Dabei setzt Google Cookies und überträgt Daten auch in die USA. Ohne deine Zustimmung wird nichts geladen. Du kannst die Entscheidung jederzeit unter „Cookie-Einstellungen“ ändern. <a href="/datenschutz#google-analytics">Mehr erfahren</a></p>
    <div class="consent-actions">
      <button type="button" class="btn btn-sm btn-quiet" data-consent="deny">Ablehnen</button>
      <button type="button" class="btn btn-sm btn-quiet" data-consent="accept">Akzeptieren</button>
    </div>
  </div>
`;
for (const f of ['dist/index.html', 'dist/impressum.html', 'dist/datenschutz.html']) {
  let s = readFileSync(f, 'utf8');
  if (gaId) {
    s = s.replace('</head>', `  <script src="/analytics.js" data-ga="${esc(gaId)}" defer></script>\n</head>`)
      .replace('<a href="/datenschutz">Datenschutz</a></nav>', '<a href="/datenschutz">Datenschutz</a><button type="button" class="link" data-consent-open>Cookie-Einstellungen</button></nav>')
      .replace('</body>', CONSENT + '</body>');
  }
  writeFileSync(f, s);
}
if (!gaId) rmSync('dist/analytics.js');

console.log('dist/ gebaut:', readdirSync('dist').join(', '));
