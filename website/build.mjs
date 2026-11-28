// Baut die statische Seite nach dist/: kopiert site/, Schriften und Sveltia CMS
// und setzt die Anbieterdaten aus content/impressum.json in Impressum und Datenschutz ein.
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const d = JSON.parse(readFileSync('content/impressum.json', 'utf8'));
for (const k of ['inhaber', 'strasse', 'plz_ort', 'email']) if (!d[k]) throw new Error(`Impressum: Feld "${k}" fehlt`);

rmSync('dist', { recursive: true, force: true });
cpSync('site', 'dist', { recursive: true });
mkdirSync('dist/fonts', { recursive: true });
const fs = 'node_modules/@fontsource-variable/roboto/files/';
for (const f of ['roboto-latin-wght-normal.woff2', 'roboto-latin-ext-wght-normal.woff2']) cpSync(fs + f, 'dist/fonts/' + f);
const sv = 'node_modules/@sveltia/cms/dist/';
cpSync(sv + 'sveltia-cms.js', 'dist/admin/sveltia-cms.js');
cpSync(sv + 'chunks', 'dist/admin/chunks', { recursive: true, filter: (p) => !p.endsWith('.map') });

const lines = [d.firma, d.firma ? `Inhaber: ${d.inhaber}` : d.inhaber, d.strasse, d.plz_ort, d.land].filter(Boolean).map(esc);
const mail = `<a href="mailto:${esc(d.email)}">${esc(d.email)}</a>`;
const anschrift = `<address>\n        ${lines.join('<br>\n        ')}\n      </address>`;
const kontakt = [`<p>E-Mail: ${mail}</p>`, d.telefon && `<p>Telefon: ${esc(d.telefon)}</p>`].filter(Boolean).join('\n      ');
const ust = d.ust_id ? `<h2>Umsatzsteuer-ID</h2>\n      <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: ${esc(d.ust_id)}</p>` : '';
const verantwortlich = `<address>\n        ${[...lines, `E-Mail: ${mail}`].join('<br>\n        ')}\n      </address>`;

const fill = (file, map) => {
  let s = readFileSync(file, 'utf8');
  for (const [k, v] of Object.entries(map)) {
    if (!s.includes(`<!--${k}-->`)) throw new Error(`${file}: Platzhalter ${k} fehlt`);
    s = s.replace(`<!--${k}-->`, v);
  }
  writeFileSync(file, s);
};
fill('dist/impressum.html', { ANSCHRIFT: anschrift, KONTAKT: kontakt, UST: ust });
fill('dist/datenschutz.html', { VERANTWORTLICHER: verantwortlich });
console.log('dist/ gebaut:', readdirSync('dist').join(', '));
