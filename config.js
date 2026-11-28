// Zentrale Einstellungen der Erweiterung.
export const CONFIG = {
  donate: {
    // Ko-fi-Spendenformular. Es wird erst nach Klick auf den Button im Popup geladen.
    embed: 'https://ko-fi.com/paulcodes961176/?hidefeed=true&widget=true&embed=true&preview=true',
    // Dieselbe Seite im Browser, falls das eingebettete Formular nicht lädt
    url: 'https://ko-fi.com/paulcodes961176',
    label: 'Tool unterstützen',
  },
  // Wartezeit nach dem Neuladen, damit nachgeladene Tracker erfasst werden (ms)
  settleDelay: 2500,
  // Mindestdauer der Ladeanzeige beim Scan (ms)
  minLoading: 1000,
};
