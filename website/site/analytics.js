// Google Analytics 4 nur mit Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG).
// Wird nur eingebunden, wenn in content/allgemein.json eine Mess-ID steht (siehe build.mjs).
// Vor der Einwilligung wird nichts von Google geladen und kein Cookie gesetzt.
// Die Entscheidung liegt im localStorage („ga-consent“) – technisch notwendig nach § 25 Abs. 2 Nr. 2 TDDDG.
(() => {
  const ID = document.currentScript && document.currentScript.dataset.ga;
  if (!ID || !/^G-[A-Z0-9]+$/.test(ID)) return;
  const KEY = 'ga-consent';
  const banner = document.getElementById('consent');
  if (!banner) return;

  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify({ v, at: new Date().toISOString() })); } catch (e) { /* privates Fenster */ } };

  let loaded = false;
  function load() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    // Consent Mode: nur Analyse erlaubt, alles für Werbung bleibt aus
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('js', new Date());
    gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID);
    document.head.append(s);
  }

  // GA-Cookies löschen (bei Widerruf)
  function clearCookies() {
    const host = location.hostname;
    const domains = ['', host, '.' + host, '.' + host.split('.').slice(-2).join('.')];
    document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^_ga(_|$)/.test(n)).forEach((n) => {
      domains.forEach((d) => { document.cookie = `${n}=; Max-Age=0; path=/${d ? '; domain=' + d : ''}`; });
    });
  }

  const show = () => { banner.hidden = false; banner.querySelector('[data-consent="deny"]').focus({ preventScroll: true }); };
  const hide = () => { banner.hidden = true; };

  banner.addEventListener('click', (e) => {
    const b = e.target.closest('[data-consent]');
    if (!b) return;
    const yes = b.dataset.consent === 'accept';
    const before = read();
    write(yes ? 'granted' : 'denied');
    hide();
    if (yes) load();
    else if (before && before.v === 'granted') { clearCookies(); location.reload(); }
  });
  document.querySelectorAll('[data-consent-open]').forEach((b) => b.addEventListener('click', show));

  // Conversions: Klick auf einen Store-Button und Start des Demo-Videos
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-store]');
    if (a && loaded) gtag('event', 'store_click', { link_position: a.dataset.store, transport_type: 'beacon' });
  });
  const video = document.querySelector('.video-frame video');
  if (video) video.addEventListener('play', () => { if (loaded) gtag('event', 'video_start', { video_title: 'Demo' }); }, { once: true });

  const c = read();
  if (c && c.v === 'granted') load();
  else if (!c) show();
})();
