// Export: Markdown-Text und eigenständiger HTML-Bericht
import { SEVERITY } from './analyze.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const fmtDate = (iso) => new Date(iso).toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' });
const SEV_ORDER = ['critical', 'warning', 'info', 'ok'];
const DISCLAIMER = 'Automatisierte Einschätzung auf Basis heuristischer Prüfungen der aktuell geladenen Seite. Keine Rechtsberatung. Ersetzt keine vollständige Datenschutzprüfung.';

export function toMarkdown(r) {
  const L = [
    `# DSGVO-Scan: ${r.meta.host}`, '',
    `- URL: ${r.meta.url}`,
    `- Datum: ${fmtDate(r.meta.scannedAt)}`,
    `- Score: ${r.score}/100 (${r.grade.label})`,
    `- Einwilligungsstatus: ${r.consent.label}`,
    `- Befunde: ${r.counts.critical} kritisch, ${r.counts.warning} Warnungen, ${r.counts.info} Hinweise`, '',
  ];
  for (const sev of SEV_ORDER) {
    const list = r.findings.filter((f) => f.sev === sev);
    if (!list.length) continue;
    L.push(`## ${SEVERITY[sev].label} (${list.length})`, '');
    for (const f of list) {
      L.push(`### ${f.title}`);
      if (f.text) L.push(f.text);
      if (f.fix) L.push(`**Empfehlung:** ${f.fix}`);
      if (f.law) L.push(`*Grundlage:* ${f.law}`);
      (f.items || []).forEach((i) => L.push(`- ${i}`));
      L.push('');
    }
  }
  L.push('---', DISCLAIMER);
  return L.join('\n');
}

export function toHTML(r) {
  const color = { critical: 'hsl(4 62% 44%)', warning: 'hsl(32 80% 38%)', info: 'hsl(212 55% 42%)', ok: 'hsl(150 42% 32%)' };
  const soft = { critical: 'hsl(4 70% 93%)', warning: 'hsl(38 80% 91%)', info: 'hsl(212 60% 93%)', ok: 'hsl(150 40% 91%)' };
  const gradeColor = { good: color.ok, mid: color.warning, bad: color.critical }[r.grade.key];

  const findings = SEV_ORDER.map((sev) => {
    const list = r.findings.filter((f) => f.sev === sev);
    if (!list.length) return '';
    return `<h2>${SEVERITY[sev].label} <span class="n">${list.length}</span></h2>` + list.map((f) => `
      <article style="border-left-color:${color[sev]};background:${soft[sev]}">
        <h3><span class="tag" style="color:${color[sev]}">${esc(SEVERITY[sev].label)}</span> ${esc(f.title)}</h3>
        ${f.text ? `<p>${esc(f.text)}</p>` : ''}
        ${f.fix ? `<p><strong>Empfehlung:</strong> ${esc(f.fix)}</p>` : ''}
        ${f.law ? `<p class="law">Grundlage: ${esc(f.law)}</p>` : ''}
        ${(f.items || []).length ? `<ul>${f.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}
      </article>`).join('');
  }).join('');

  const tpRows = r.thirdParty.map((t) => `<tr><td>${esc(t.host)}</td><td>${esc(t.label || '–')}</td><td>${t.count}</td><td>${esc(t.types.join(', '))}</td></tr>`).join('');
  const cookieRows = r.cookies.map((c) => `<tr><td>${esc(c.name)}</td><td>${esc(c.domain)}</td><td>${esc(c.service || '–')}</td><td>${esc(c.category)}</td></tr>`).join('');

  return `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>DSGVO-Scan – ${esc(r.meta.host)}</title>
<style>
  :root { --bg: hsl(220 20% 94%); --surface: hsl(220 25% 95%); --heading: hsl(224 32% 10%); --text: hsl(224 18% 17%); --muted: hsl(224 10% 40%); --border: hsl(220 15% 84%); }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--bg); color: var(--text); font: 14px/1.55 Roboto, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }
  .wrap { max-width: 860px; margin: 0 auto; padding: 40px 24px 64px; }
  h1 { color: var(--heading); font-size: 26px; margin: 0 0 4px; letter-spacing: -0.01em; }
  h2 { color: var(--heading); font-size: 18px; margin: 32px 0 12px; }
  h2 .n { color: var(--muted); font-weight: 500; }
  h3 { color: var(--heading); font-size: 15px; margin: 0 0 6px; }
  .muted { color: var(--muted); }
  .summary { display: flex; gap: 24px; align-items: center; background: var(--surface); border: 1px solid var(--border); border-radius: 6px; padding: 20px 24px; box-shadow: 0 1px 1px hsl(216 30% 10% / .04), 0 1px 3px hsl(216 30% 10% / .06); margin-top: 24px; }
  .score { font-size: 44px; font-weight: 700; color: ${gradeColor}; line-height: 1; }
  .score small { font-size: 16px; color: var(--muted); font-weight: 500; }
  article { border-left: 3px solid; border-radius: 6px; padding: 12px 16px; margin: 10px 0; }
  article p { margin: 4px 0; }
  .tag { font-size: 11px; text-transform: uppercase; letter-spacing: .06em; font-weight: 700; margin-right: 6px; }
  .law { color: var(--muted); font-size: 13px; }
  ul { margin: 6px 0 0; padding-left: 20px; font: 12px/1.6 "Roboto Mono", ui-monospace, Menlo, Consolas, monospace; word-break: break-all; }
  table { width: 100%; border-collapse: collapse; background: var(--surface); border: 1px solid var(--border); border-radius: 6px; overflow: hidden; font-size: 13px; }
  th, td { text-align: left; padding: 7px 10px; border-bottom: 1px solid var(--border); word-break: break-all; }
  th { color: var(--heading); background: hsl(220 18% 90%); }
  footer { margin-top: 40px; font-size: 13px; color: var(--muted); }
</style></head>
<body><div class="wrap">
  <h1>DSGVO-Scan: ${esc(r.meta.host)}</h1>
  <div class="muted">${esc(r.meta.url)} · ${esc(fmtDate(r.meta.scannedAt))}</div>
  <div class="summary">
    <div class="score">${r.score}<small>/100</small></div>
    <div><strong style="color:var(--heading)">${esc(r.grade.label)}</strong> – ${esc(r.grade.text)}<br>
    <span class="muted">${r.counts.critical} kritisch · ${r.counts.warning} Warnungen · ${r.counts.info} Hinweise · ${r.counts.ok} OK</span><br>
    <span class="muted">Einwilligungsstatus beim Scan: ${esc(r.consent.label)}</span></div>
  </div>
  ${findings}
  <h2>Drittanbieter-Verbindungen <span class="n">${r.thirdParty.length}</span></h2>
  ${r.thirdParty.length ? `<table><thead><tr><th>Host</th><th>Dienst</th><th>Anfragen</th><th>Typ</th></tr></thead><tbody>${tpRows}</tbody></table>` : '<p class="muted">Keine.</p>'}
  <h2>Cookies <span class="n">${r.cookies.length}</span></h2>
  ${r.cookies.length ? `<table><thead><tr><th>Name</th><th>Domain</th><th>Dienst</th><th>Kategorie</th></tr></thead><tbody>${cookieRows}</tbody></table>` : '<p class="muted">Keine.</p>'}
  ${r.meta.deep ? '' : '<p class="muted">Nur per JavaScript lesbare Cookies der Hauptdomain erfasst.</p>'}
  <footer>${esc(DISCLAIMER)}</footer>
</div></body></html>`;
}
