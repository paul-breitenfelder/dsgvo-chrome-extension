// Lädt fehlende Blog-Titelbilder von Unsplash und legt sie selbst gehostet unter site/img/blog/ ab.
// Quelle ist das Feld bild_quelle (Link zur Fotoseite), Ziel das Feld bild (/img/blog/<slug>.jpg).
// Format: Querformat 1600×900, JPEG, Qualität 75. Läuft im GitHub-Workflow „Blog-Bilder“, ohne npm-Pakete.
// Meldungen erscheinen in GitHub als Annotationen (::notice:: / ::error::).
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const PARAMS = 'w=1600&h=900&fit=crop&crop=entropy&fm=jpg&q=75';
const UA = { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36', accept: 'text/html,image/*,*/*' };
const gh = (lvl, msg) => console.log(process.env.GITHUB_ACTIONS ? `::${lvl} title=Blog-Bilder::${msg}` : `${lvl}: ${msg}`);
let fehler = 0, neu = 0;

// Nur die beiden benötigten Felder aus dem Frontmatter lesen
function felder(md) {
  const fm = md.match(/^---\n([\s\S]*?)\n---/)?.[1] || '';
  const get = (k) => fm.match(new RegExp(`^${k}:\\s*["']?([^"'\\n]+?)["']?\\s*$`, 'm'))?.[1];
  return { bild: get('bild'), quelle: get('bild_quelle'), original: get('bild_original') };
}

async function basisUrl(quelle) {
  const id = new URL(quelle).pathname.split('/').filter(Boolean).pop().slice(-11);
  // 1. Offizieller Download-Link der Fotoseite, leitet (ggf. über mehrere Stufen) auf images.unsplash.com weiter
  let url = `https://unsplash.com/photos/${id}/download?force=true`;
  const kette = [];
  let dl;
  for (let hop = 0; hop < 6; hop++) {
    dl = await fetch(url, { headers: UA, redirect: 'manual' });
    const loc = dl.headers.get('location');
    kette.push(`${dl.status}${loc ? ' → ' + loc.slice(0, 120) : ''}`);
    if (!(dl.status >= 300 && dl.status < 400 && loc)) break;
    const next = new URL(loc, url);
    if (next.hostname === 'plus.unsplash.com') throw new Error(`Unsplash+-Foto (${id}), nicht kostenlos`);
    if (next.hostname === 'images.unsplash.com' && next.pathname.startsWith('/photo-')) return next.origin + next.pathname;
    url = next.href;
  }
  // 2. Ersatzweise og:image der Fotoseite
  const res = await fetch(quelle, { headers: UA });
  const html = res.ok ? await res.text() : '';
  const og = html.match(/<meta[^>]*property="og:image"[^>]*content="([^"]+)"/)?.[1] || html.match(/<meta[^>]*content="([^"]+)"[^>]*property="og:image"/)?.[1] || '';
  if (og.startsWith('https://images.unsplash.com/photo-')) return og.replace(/&amp;/g, '&').split('?')[0];
  throw new Error(`keine Bildadresse gefunden (Download: ${kette.join(' | ')}; Fotoseite ${res.status})`);
}

for (const lang of readdirSync('content/blog')) {
  for (const f of readdirSync(`content/blog/${lang}`).filter((x) => x.endsWith('.md'))) {
    const { bild, quelle, original } = felder(readFileSync(`content/blog/${lang}/${f}`, 'utf8'));
    if (!bild || !quelle || !bild.startsWith('/img/blog/')) continue;
    const ziel = 'site' + bild;
    if (existsSync(ziel)) continue;
    try {
      if (!/^https:\/\/unsplash\.com\/photos\//.test(quelle)) throw new Error('bild_quelle ist keine Unsplash-Fotoseite');
      // bild_original (images.unsplash.com) direkt nutzen: unsplash.com selbst sperrt automatisierte Abrufe (Bot-Schutz)
      const direkt = original && /^https:\/\/images\.unsplash\.com\/photo-[\w-]+$/.test(original) ? original : null;
      const url = (direkt || (await basisUrl(quelle))) + '?' + PARAMS;
      const res = await fetch(url, { headers: UA });
      const typ = res.headers.get('content-type') || '';
      if (!res.ok || !typ.startsWith('image/')) throw new Error(`Bild antwortet mit ${res.status} (${typ})`);
      const buf = Buffer.from(await res.arrayBuffer());
      mkdirSync(dirname(ziel), { recursive: true });
      writeFileSync(ziel, buf);
      neu++;
      console.log(`✓ ${ziel} (${Math.round(buf.length / 1024)} KB) ← ${url}`);
    } catch (e) {
      fehler++;
      gh('error', `${lang}/${f}: ${e.message}`);
    }
  }
}
gh(fehler ? 'error' : 'notice', `${neu} Bild(er) geladen, ${fehler} Fehler.`);
// Teilerfolge trotzdem committen; nur scheitern, wenn gar nichts geladen werden konnte
if (fehler && !neu) process.exit(1);
