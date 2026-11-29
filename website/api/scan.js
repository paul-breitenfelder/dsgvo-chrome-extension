// Online-Scanner: öffnet die Seite in einem frischen Headless-Chrome (wie ein Erstbesuch),
// führt dieselbe Prüfung wie die Erweiterung aus und gibt den Bericht als JSON zurück.
// Die Prüflogik in _lib/ ist eine Kopie aus dem Hauptordner (npm run sync).
import dns from 'node:dns/promises';
import net from 'node:net';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
import { scanPage } from './_lib/scanner.js';
import { analyze } from './_lib/analyze.js';
import { DB } from './_lib/rules.js';

const SETTLE_MS = 2500;      // wie CONFIG.settleDelay der Erweiterung
const NAV_TIMEOUT = 25000;
const LIMIT_PER_HOUR = 20;   // pro IP und Instanz; zusätzlich Vercel-Firewall-Regel setzen

// ------------------------------------------------------------ Schutz vor Missbrauch (SSRF)
const PRIVATE_V4 = [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16],
  ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['224.0.0.0', 3],
];
const v4num = (ip) => ip.split('.').reduce((n, p) => (n << 8) + Number(p), 0) >>> 0;
const isPrivateV4 = (ip) => PRIVATE_V4.some(([base, bits]) => {
  const mask = bits === 0 ? 0 : (~0 << (32 - bits)) >>> 0;
  return (v4num(ip) & mask) === (v4num(base) & mask);
});
const isPrivateIp = (ip) => {
  if (net.isIPv4(ip)) return isPrivateV4(ip);
  const v = ip.toLowerCase();
  if (v.startsWith('::ffff:')) return isPrivateIp(v.slice(7));
  return v === '::' || v === '::1' || /^f[cd]/.test(v) || /^fe[89ab]/.test(v) || v.startsWith('ff');
};

async function hostIsPublic(host) {
  if (process.env.SCAN_ALLOW_PRIVATE === '1') return true; // nur für lokale Tests
  const h = host.replace(/^\[|\]$/g, '');
  if (!h || h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local') || h.endsWith('.internal')) return false;
  if (net.isIP(h)) return !isPrivateIp(h);
  try {
    const addrs = await dns.lookup(h, { all: true, verbatim: true });
    return addrs.length > 0 && addrs.every((a) => !isPrivateIp(a.address));
  } catch (e) {
    return false;
  }
}

export function normalizeUrl(input) {
  let s = String(input || '').trim();
  if (!s || s.length > 2000) return null;
  if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
  let u;
  try { u = new URL(s); } catch (e) { return null; }
  if (!['http:', 'https:'].includes(u.protocol) || u.username || u.password) return null;
  if (u.port && !['80', '443'].includes(u.port) && process.env.SCAN_ALLOW_PRIVATE !== '1') return null;
  if (!u.hostname.includes('.')) return null;
  u.hash = '';
  return u;
}

const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 3600e3);
  list.push(now);
  hits.set(ip, list);
  return list.length > LIMIT_PER_HOUR;
}

// ------------------------------------------------------------ Browser
async function launch() {
  if (process.env.CHROME_PATH) {
    return puppeteer.launch({ executablePath: process.env.CHROME_PATH, headless: true, args: ['--no-sandbox', ...(process.env.CHROME_ARGS || '').split('|').filter(Boolean)] });
  }
  return puppeteer.launch({
    args: chromium.args,
    executablePath: await chromium.executablePath(),
    headless: true,
    defaultViewport: { width: 1366, height: 900 },
  });
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function scan(target) {
  const browser = await launch();
  try {
    const context = await browser.createBrowserContext(); // frisch: keine Cookies, kein Speicher
    const page = await context.newPage();
    await page.setViewport({ width: 1366, height: 900 });
    await page.setExtraHTTPHeaders({ 'Accept-Language': 'de-DE,de;q=0.9,en;q=0.7' });

    // Jede Navigation (auch Weiterleitungen und Frames) nur zu öffentlichen Adressen
    await page.setRequestInterception(true);
    const checked = new Map();
    page.on('request', async (req) => {
      let host;
      try { host = new URL(req.url()).hostname; } catch (e) { return req.abort(); }
      if (/^(data|blob):/.test(req.url())) return req.continue();
      if (!checked.has(host)) checked.set(host, hostIsPublic(host));
      const ok = await checked.get(host);
      return ok ? req.continue() : req.abort('blockedbyclient');
    });

    const res = await page.goto(target.href, { waitUntil: 'networkidle2', timeout: NAV_TIMEOUT }).catch((e) => {
      if (/timeout/i.test(String(e && e.message))) return null; // Seite lädt endlos nach: trotzdem prüfen
      throw e;
    });
    if (res && res.status() >= 400) throw Object.assign(new Error(`Die Seite antwortet mit Status ${res.status()}.`), { status: 422 });
    await sleep(SETTLE_MS);

    const raw = await page.evaluate(scanPage, { services: DB.services, cmps: DB.cmps });
    const client = await page.createCDPSession();
    const { cookies } = await client.send('Network.getAllCookies');
    const browserCookies = cookies.map((c) => ({ name: c.name, domain: c.domain, path: c.path, httpOnly: c.httpOnly, secure: c.secure, session: c.session }));
    const report = analyze(raw, browserCookies);
    report.meta.source = 'web';
    return report;
  } finally {
    await browser.close().catch(() => {});
  }
}

// ------------------------------------------------------------ Handler
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  // Nur in Vorschau-Deployments: GET /api/scan?url=… zum schnellen Testen
  const previewGet = req.method === 'GET' && process.env.VERCEL_ENV === 'preview' && req.query && req.query.url;
  if (req.method !== 'POST' && !previewGet) {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Nur POST.' });
  }
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) return res.status(429).json({ error: 'Zu viele Scans. Bitte versuche es in einer Stunde erneut.' });

  let body = previewGet ? { url: req.query.url } : req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const target = normalizeUrl(body && body.url);
  if (!target) return res.status(400).json({ error: 'Bitte gib eine gültige Website-Adresse ein, z. B. deine-website.de.' });
  if (!(await hostIsPublic(target.hostname))) return res.status(400).json({ error: 'Diese Adresse ist nicht öffentlich erreichbar.' });

  try {
    const report = await scan(target);
    return res.status(200).json({ report });
  } catch (e) {
    const msg = /ERR_NAME_NOT_RESOLVED|ENOTFOUND/.test(String(e && e.message))
      ? 'Die Adresse wurde nicht gefunden.'
      : e.status ? e.message : 'Die Seite konnte nicht geprüft werden. Ist sie erreichbar?';
    return res.status(e.status || 502).json({ error: msg });
  }
}
