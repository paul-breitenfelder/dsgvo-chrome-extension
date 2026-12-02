// Mobile Navigation: Hamburger-Button rechts neben dem CTA öffnet die Hauptnavigation als Vollbild-Menü.
// Ohne JavaScript bleibt die Navigation als scrollbare Zeile unter dem Logo sichtbar (siehe style.css, html:not(.js)).
document.documentElement.classList.add('js');
const btn = document.querySelector('.navtoggle');
const menu = document.getElementById('hauptmenu');
if (btn && menu) {
  const mobile = matchMedia('(max-width: 900px)');
  const isOpen = () => btn.getAttribute('aria-expanded') === 'true';
  const set = (open, { focus = true } = {}) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? btn.dataset.close : btn.dataset.open);
    document.documentElement.classList.toggle('menu-open', open);
    // Inhalt hinter dem Menü für Tastatur und Screenreader sperren
    for (const el of document.querySelectorAll('main, footer, .skip')) el.inert = open;
    if (open && focus) menu.querySelector('a')?.focus({ preventScroll: true });
  };
  btn.addEventListener('click', () => set(!isOpen()));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) { set(false); btn.focus(); }
  });
  mobile.addEventListener('change', (e) => { if (!e.matches && isOpen()) set(false, { focus: false }); });
  // Zurück-Navigation aus dem Cache (bfcache): Menü geschlossen anzeigen
  addEventListener('pageshow', () => { if (isOpen()) set(false, { focus: false }); });
}
