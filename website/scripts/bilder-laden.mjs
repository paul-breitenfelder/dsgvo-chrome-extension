// Lädt die Unsplash-Fotos der Blogartikel auf den eigenen Server (site/img/blog/).
// Die Website bindet keine Bilder von Unsplash ein: Besucher bauen keine Verbindung zu Unsplash auf.
//
//   npm run bilder           lädt nur fehlende Bilder
//   npm run bilder -- --alle lädt alle Bilder neu
//
// Quelle ist das Feld „unsplash_id“ im Artikel, Ziel das Feld „bild“.
// Wer im CMS ein eigenes Bild hochlädt, löscht „unsplash_id“ einfach.
import { readFileSync, readdirSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import matter from 'gray-matter';

const alle = process.argv.includes('--alle');
const dir = 'content/blog';
let geladen = 0, fehler = 0;

for (const f of readdirSync(dir).filter((x) => x.endsWith('.md'))) {
  const { data } = matter(readFileSync(`${dir}/${f}`, 'utf8'));
  if (!data.unsplash_id || !data.bild) continue;
  if (!/^[A-Za-z0-9_-]{6,20}$/.test(data.unsplash_id)) { console.error(`✗ ${f}: unsplash_id ungültig`); fehler++; continue; }
  if (!/^\/img\/blog\/[a-z0-9-]+\.jpg$/.test(data.bild)) { console.error(`✗ ${f}: bild muss /img/blog/<name>.jpg sein`); fehler++; continue; }
  const ziel = 'site' + data.bild;
  if (existsSync(ziel) && !alle) continue;

  // Bevorzugt die Bilddatei auf dem Unsplash-CDN (Feld „bild_original“, aus og:image der Fotoseite):
  // unsplash.com selbst sperrt automatisierte Abrufe per Bot-Schutz, images.unsplash.com nicht.
  // Zuschnitt 1600 × 900 (16:9), JPEG, Qualität 75.
  // Ohne „bild_original“: Download-Endpunkt (zählt den Download bei Unsplash, wie es die Richtlinien wünschen).
  const cdn = typeof data.bild_original === 'string' && /^https:\/\/images\.unsplash\.com\/photo-[\w-]+$/.test(data.bild_original) ? data.bild_original : null;
  const url = cdn ? `${cdn}?w=1600&h=900&fit=crop&crop=entropy&fm=jpg&q=75` : `https://unsplash.com/photos/${data.unsplash_id}/download?force=true&w=1600`;
  try {
    const res = await fetch(url, { redirect: 'follow' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    if (!String(res.headers.get('content-type')).startsWith('image/jpeg')) throw new Error(`kein JPEG (${res.headers.get('content-type')})`);
    mkdirSync(dirname(ziel), { recursive: true });
    writeFileSync(ziel, Buffer.from(await res.arrayBuffer()));
    console.log(`✓ ${ziel}`);
    geladen++;
  } catch (e) {
    console.error(`✗ ${f}: ${e.message}`);
    fehler++;
  }
}
console.log(`${geladen} Bild(er) geladen${fehler ? `, ${fehler} Fehler` : ''}.`);
if (fehler) process.exitCode = 1;
