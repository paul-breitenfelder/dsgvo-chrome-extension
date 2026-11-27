// Zentrale Einstellungen der Erweiterung.
export const CONFIG = {
  donate: {
    // Ko-fi-Seite (aus dem Ko-fi-Widget, ID H6J42BEEL6). Externe Widget-Skripte sind in
    // Manifest-V3-Erweiterungen nicht erlaubt, daher wird die Seite direkt verlinkt.
    url: 'https://ko-fi.com/H6J42BEEL6',
    label: 'Kauf mir einen Kaffee',
    placeholder: false,
  },
  // Wartezeit nach dem Neuladen, damit nachgeladene Tracker erfasst werden (ms)
  settleDelay: 2500,
  // Mindestdauer der Ladeanzeige beim Scan (ms)
  minLoading: 1000,
};
