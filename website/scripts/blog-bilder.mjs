// Lädt fehlende Blog-Titelbilder von Unsplash und legt sie selbst gehostet unter site/img/blog/ ab.
// Quelle ist das Feld bild_quelle (Link zur Fotoseite), Ziel das Feld bild (/img/blog/<slug>.jpg).
// Format: Querformat 1600×900, JPEG, Qualität 75. Läuft im GitHub-Workflow „Blog-Bilder“.
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import matter from 'gray-matter';

const PARAMS = 'w=1600&h=900&fit=crop&crop=entropy&fm=jpg&q=75';
const UA = { 'user-agent': 'Mozilla/5.0 (compatible; dsgvo-scanner-blog-bilder/1.0)' };
let fehler = 0, neu = 0;

async function bildUrl(seite) {
  const res = await fetch(seite, { headers: UA, redirect: 'follow' });
  if (!res.ok) throw new Error(`Fotoseite antwortet mit ${res.status}`);
  const html = await res.text();
  if (/plus\.unsplash\.com/.test(html.match(/<meta[^>]+property="og:image"[^>]+>/)?.[0] || '')) throw new Error('Unsplash+-Foto, nicht kostenlos');
  const og = html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/)?.[1]
    || html.match(/https:\/\/images\.unsplash\.com\/photo-[A-Za-z0-9_-]+/)?.[0];
  if (!og || !og.startsWith('https://images.unsplash.com/')) throw new Error('keine Bildadresse auf der Fotoseite gefunden');
  return og.replace(/&amp;/g, '&').split('?')[0] + '?' + PARAMS;
}

for (const lang of readdirSync('content/blog')) {
  for (const f of readdirSync(`content/blog/${lang}`).filter((x) => x.endsWith('.md'))) {
    const { data } = matter(readFileSync(`content/blog/${lang}/${f}`, 'utf8'));
    if (!data.bild || !data.bild_quelle || !String(data.bild).startsWith('/img/blog/')) continue;
    const ziel = 'site' + data.bild;
    if (existsSync(ziel)) continue;
    try {
      if (!/^https:\/\/unsplash\.com\/photos\//.test(data.bild_quelle)) throw new Error('bild_quelle ist keine Unsplash-Fotoseite');
      const url = await bildUrl(data.bild_quelle);
      const res = await fetch(url, { headers: UA });
      const typ = res.headers.get('content-type') || '';
      if (!res.ok || !typ.startsWith('image/')) throw new Error(`Bild antwortet mit ${res.status} (${typ})`);
      const buf = Buffer.from(await res.arrayBuffer());
      mkdirSync(dirname(ziel), { recursive: true });
      writeFileSync(ziel, buf);
      neu++;
      console.log(`✓ ${ziel} (${Math.round(buf.length / 1024)} KB) ← ${data.bild_quelle}`);
    } catch (e) {
      fehler++;
      console.error(`✗ ${lang}/${f}: ${e.message}`);
    }
  }
}
console.log(`${neu} Bild(er) geladen, ${fehler} Fehler.`);
if (fehler) process.exit(1);
