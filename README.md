# DSGVO-Scanner – Chrome-Erweiterung

Prüft die aktuell geöffnete Webseite auf typische DSGVO- und TDDDG-Probleme und gibt einen Score mit konkreten Empfehlungen aus.

## Installation (Entwicklermodus)

1. ZIP entpacken.
2. In Chrome `chrome://extensions` öffnen.
3. Oben rechts **Entwicklermodus** aktivieren.
4. **Entpackte Erweiterung laden** → den Ordner `dsgvo-scanner` wählen.
5. Erweiterung anpinnen (Puzzle-Symbol → Pin) und auf einer beliebigen Webseite anklicken.

## Was geprüft wird

| Bereich | Prüfungen |
|---|---|
| Grundlagen | HTTPS, Mixed Content |
| Pflichtangaben | Link mit dem Text „Impressum“ (§ 5 DDG) und „Datenschutz…“ (Art. 13 DSGVO) – geprüft wird nur der sichtbare Linktext |
| Einwilligung | 20+ Consent-Tools (Borlabs, Usercentrics, Cookiebot, CCM19, Real Cookie Banner, OneTrust …), IAB TCF, sichtbarer Banner, „Ablehnen“ auf erster Ebene, vorab blockierte Skripte |
| Drittanbieter | ~60 Dienste: Google Analytics/Ads/Tag Manager, Meta Pixel, LinkedIn, TikTok, Hotjar, Clarity, YouTube, Maps, Vimeo, Doctolib, jameda, Calendly, reCAPTCHA, Chat-Widgets, CDNs u. v. m. – jeweils mit Drittland-Hinweis |
| Cookieloses Tracking | Matomo, etracker, Google Analytics (Consent Mode) u. a. werden als cookielos erkannt, wenn sie keine Cookies oder Speichereinträge setzen; datensparsame Tools wie Plausible, Umami, Fathom, Simple Analytics, Pirsch, Koko oder Burst gelten nicht als einwilligungspflichtig |
| Google Fonts | Externe Einbindung inkl. Preconnect (LG München I, 3 O 17493/20) |
| Cookies | Zuordnung zu Diensten und Kategorien (Tracking, notwendig, Einwilligung, unbekannt) |
| Formulare | HTTP-Ziel, Versand an Drittanbieter, fehlender Datenschutzhinweis |
| Header | Referrer-Policy, HSTS, X-Powered-By |

### Einwilligungsstatus

Das Ergebnis hängt davon ab, ob der Banner bereits beantwortet wurde. Der Scanner erkennt das selbst:

- **Banner offen**: Alles, was bereits lädt, lädt ohne Einwilligung → kritisch.
- **Entscheidung gespeichert**: Befunde werden zu Hinweisen abgestuft.
- **Erstbesuch simulieren**: Löscht Cookies und Speicher der Seite (und der erkannten Drittanbieter), lädt neu und scannt dann. So siehst du den Zustand vor jeder Einwilligung. Achtung: Du wirst auf der Seite dabei ggf. ausgeloggt.

### Berechtigungen

- Standard: nur `activeTab` – die Erweiterung liest eine Seite ausschließlich, wenn du sie anklickst.
- **Erweiterte Analyse** / **Erstbesuch simulieren** fragen einmalig nach Zugriff auf die Domain der Seite und ihre Drittanbieter-Domains. Erst damit sind HttpOnly- und Drittanbieter-Cookies auslesbar.
- Es werden keine Daten an externe Server gesendet. Die Analyse läuft vollständig lokal. Details: [DATENSCHUTZ.md](DATENSCHUTZ.md)

## Spenden-Button

„Tool unterstützen“ lädt das Ko-fi-Spendenformular im Popup. Vorher wird nichts von Ko-fi geladen. Einstellungen in `config.js`:

```js
donate: {
  embed: 'https://ko-fi.com/<name>/?hidefeed=true&widget=true&embed=true&preview=true', // eingebettetes Formular
  url: 'https://ko-fi.com/<name>',  // Link „Im Browser öffnen“
  label: 'Tool unterstützen',
},
```

## Dateien

| Datei | Zweck |
|---|---|
| `manifest.json` | Manifest V3 |
| `popup.html / .css / .js` | Oberfläche und Ablaufsteuerung |
| `scanner.js` | Wird in die Seite injiziert und sammelt die Rohdaten |
| `analyze.js` | Bewertung, Befunde und Score |
| `rules.js` | Signatur-Datenbank (Dienste, Consent-Tools, Cookies) – leicht erweiterbar |
| `report.js` | Export als HTML-Bericht und Markdown-Text |
| `config.js` | Spenden-Link und Einstellungen |
| `website/` | Landingpage mit Impressum und Datenschutzerklärung (statisch, auf Vercel) |

## Grenzen

- Heuristische Einschätzung, **keine Rechtsberatung**.
- Geprüft wird nur die aktuell geöffnete Seite – Unterseiten (Kontakt, Anfahrt mit Karte) separat scannen.
- Inhalte in Iframes und geschlossenen Shadow-DOMs werden nur teilweise erfasst.
- Ob eine Datenschutzerklärung inhaltlich vollständig ist, kann nicht geprüft werden.
- Chrome speichert standardmäßig max. 250 Ressourcen-Einträge – bei sehr großen Seiten können nachgeladene Tracker fehlen.

## Für den Chrome Web Store

Paket bauen:

```bash
./scripts/package.sh
```

Das erzeugt `build/dsgvo-scanner-<version>.zip` mit genau den Dateien, die die Erweiterung zur Laufzeit braucht (`manifest.json` im ZIP-Stamm). Dieses ZIP im [Developer Dashboard](https://chrome.google.com/webstore/devconsole) hochladen. Für jedes Update vorher `version` in `manifest.json` erhöhen.

Datenschutz-URL für den Store-Eintrag: https://dsgvo-scanner-erweiterung.vercel.app/datenschutz

## Website

Der Ordner `website/` enthält die Landingpage (https://dsgvo-scanner-erweiterung.vercel.app). Sie ist statisch. Metadaten (Titel, Beschreibung, Open Graph) stehen fest in `site/index.html`.

### Google Analytics (optional, nur mit Einwilligung)

Aus, solange in `content/allgemein.json` (CMS: Allgemein) keine Mess-ID `ga_id` steht. Mit Mess-ID baut `build.mjs` Banner, `analytics.js` und den Footer-Link „Cookie-Einstellungen“ ein. Vor der Einwilligung lädt nichts von Google. Gemessen werden Seitenaufrufe, `store_click` (mit `link_position` header/hero/cta) und `video_start`. Der Build bricht ab, solange die Datenschutzerklärung Google Analytics nicht beschreibt: Text in `content/vorlagen/datenschutz-google-analytics.md`.

Zusammenführen mit dem Chrome Web Store: Im Developer Dashboard unter Store-Eintrag → „Additional metrics“ → „Opt in to Google Analytics“. Der Store legt dafür eine eigene GA4-Property an (Name = Erweiterungs-ID) und meldet `page_view` und `install`. Die Store-Links der Website und der Erweiterung tragen `utm_source`/`utm_medium`/`utm_campaign`, die der Store an diese Property weitergibt. Beide Properties lassen sich in Looker Studio in einem Bericht zusammenführen.

Die Erweiterung selbst sendet keine Analysedaten.

- `site/`: HTML und CSS
- `vercel.json`: Build und Sicherheits-Header
- `package.json`: lädt nur die Schrift Roboto, die beim Build nach `dist/fonts/` kopiert wird

Lokal ansehen:

```bash
cd website
npm install
rm -rf dist && cp -r site dist && mkdir -p dist/fonts && cp node_modules/@fontsource-variable/roboto/files/roboto-latin-*wght-normal.woff2 dist/fonts/
python3 -m http.server 8000 --directory dist
```

Wird das Vercel-Projekt mit diesem Repository verbunden, muss dort als Root Directory `website` eingetragen sein.

## Inhalte bearbeiten (Sveltia CMS)

Alle Texte der Website liegen in `website/content/` und lassen sich unter `/admin` bearbeiten:

- `landing.json`: Texte der Landingpage, CTA-Bild, Seitentitel
- `datenschutz.md`: Datenschutzerklärung ab Abschnitt 2 (Markdown)
- `impressum.json`: Anbieterdaten für Impressum und „Verantwortlicher“
- `allgemein.json`: Store-Link für alle Buttons, Copyright

Anmeldung mit „Mit Zugriffstoken anmelden“ und einem GitHub Fine-grained Token (nur dieses Repository, Contents: Read and write). Jede Änderung ist ein Commit auf `main`. `website/build.mjs` setzt die Inhalte beim Build in die Seiten ein.

## Lizenz

GNU General Public License v3.0, siehe [LICENSE](LICENSE).

Die mitgelieferten Schriften Roboto und Roboto Mono stehen unter der SIL Open Font License 1.1 (`fonts/`).
