// Zentrale Einstellungen der Erweiterung.
export const CONFIG = {
  donate: {
    // Ko-fi-Spendenformular. Es wird erst nach Klick auf den Button im Popup geladen.
    embed: 'https://ko-fi.com/paulcodes961176/?hidefeed=true&widget=true&embed=true&preview=true',
    // Dieselbe Seite im Browser, falls das eingebettete Formular nicht lädt
    url: 'https://ko-fi.com/paulcodes961176',
    label: 'Tool unterstützen',
  },
  // Chrome Web Store: Bewertung und Teilen nach dem ersten erfolgreichen Scan.
  // UTM-Parameter landen in der Google-Analytics-Property des Stores (Opt-in im Developer Dashboard).
  store: {
    reviews: 'https://chromewebstore.google.com/detail/dsgvo-scanner/egbpcahoaobaaglmpjkmopgaeigomfhm/reviews?utm_source=extension&utm_medium=popup&utm_campaign=bewertung',
    share: 'https://chromewebstore.google.com/detail/dsgvo-scanner/egbpcahoaobaaglmpjkmopgaeigomfhm?utm_source=extension&utm_medium=share&utm_campaign=freunde',
    shareText: 'Kostenloser DSGVO-Scanner für Chrome: prüft Websites auf Tracker, Cookies, Google Fonts, Cookie-Banner und Pflichtangaben.',
    // Verzögerung, damit das Ergebnis zuerst sichtbar ist (ms)
    promptDelay: 1500,
  },
  // Wartezeit nach dem Neuladen, damit nachgeladene Tracker erfasst werden (ms)
  settleDelay: 2500,
  // Mindestdauer der Ladeanzeige beim Scan (ms)
  minLoading: 1000,
};
