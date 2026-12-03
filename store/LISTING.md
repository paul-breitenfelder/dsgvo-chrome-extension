# Chrome Web Store: Eintrag

Texte zum Kopieren in das Developer Dashboard. Bilder liegen in diesem Ordner.

## Store-Eintrag

**Name** (kommt aus `manifest.json`, 62 von 75 Zeichen; `short_name` bleibt „DSGVO-Scanner“)

```
DSGVO-Scanner | Datenschutzrisiken, Tracker & Cookies erkennen
```

**Kurzbeschreibung** (kommt aus `manifest.json`, 117 von 132 Zeichen)

```
Prüfe Websites auf Datenschutzrisiken nach DSGVO. Finde mit einem Klick Tracker, Cookies und fehlende Pflichtangaben.
```

**Beschreibung**

```
Prüfe Websites auf Datenschutzrisiken nach DSGVO und TDDDG. Ein Klick genügt. Du siehst sofort, wo Handlungsbedarf bestehen kann.

WAS DAS TOOL PRÜFT
• Tracker und Analyse-Tools wie Google Analytics, Meta Pixel oder Hotjar
• Cookies und Browser-Speicher, eingeordnet nach Zweck
• Google Fonts, YouTube, Maps und andere Drittanbieter
• Cookie-Banner von über 20 Consent-Tools
• Was schon vor der Einwilligung lädt
• Links zu Impressum und Datenschutzerklärung
• HTTPS, Sicherheits-Header und Formulare

Über 70 Dienste werden erkannt. Cookieloses Tracking erkennt das Tool auch. Datenschutzfreundliche Tools werden deshalb nicht als kritisch eingestuft.

SO FUNKTIONIERT ES
1. Öffne die Website.
2. Klicke auf das Symbol.
3. Lies die Einschätzung.

Zu jedem Befund gibt es eine Empfehlung und die einschlägige Rechtsgrundlage. Mit „Erstbesuch simulieren“ löscht das Tool die Cookies der Seite und lädt sie neu. So siehst du, was vor der Einwilligung passiert. Das Ergebnis speicherst du als HTML-Bericht. Oder du kopierst es in die Zwischenablage.

DEINE DATEN BLEIBEN BEI DIR
Die Prüfung läuft komplett in deinem Browser. Es gibt keinen Server und kein Tracking. Das Tool liest nur die Seite, die du gerade prüfst. Und nur, wenn du auf das Symbol klickst.

FÜR WEN
Für Website-Betreiber, Agenturen, Webdesigner und Datenschutzbeauftragte.

HINWEIS
Das Tool zeigt mögliche Datenschutzrisiken auf Basis einer automatisierten Prüfung. Es bestätigt keine DSGVO-Konformität und ersetzt keine Rechtsberatung.

Kostenlos und Open Source (GPL-3.0):
https://github.com/paul-breitenfelder/dsgvo-chrome-extension
```

**Kategorie:** Entwicklertools

**Sprache:** Deutsch

**Bilder**

| Feld | Datei |
|---|---|
| Kleine Werbekachel (440×280, Pflicht) | `kachel-440x280.png` |
| Große Werbekachel / Marquee (1400×560, optional) | `marquee-1400x560.png` |
| Screenshots (1280×800, in dieser Reihenfolge) | `1-praxis-foto.png`, `2-uebersicht.png`, `3-befunde.png`, `4-drittanbieter.png`, `5-datenschutz.png` |
| Store-Symbol / Händlersymbol (128×128) | `haendlersymbol-128.png` |

**Zusätzliche Felder**

- Offizielle URL: keine (nur mit in der Search Console bestätigter Domain möglich)
- Startseite: `https://dsgvo-scanner-erweiterung.vercel.app`
- Support-URL: `https://github.com/paul-breitenfelder/dsgvo-chrome-extension/issues`
- Inhalt nur für Erwachsene: Nein

## Datenschutz

**Einziger Zweck**

```
Die Erweiterung prüft die geöffnete Website auf typische Datenschutzrisiken nach DSGVO und TDDDG. Das Ergebnis erscheint im Popup.
```

**Begründung der Berechtigungen**

activeTab

```
Zugriff auf den aktuellen Tab, nur nach Klick auf das Symbol. Nur so kann die geöffnete Seite geprüft werden.
```

scripting

```
Führt die Prüfung in der geöffneten Seite aus. Sie liest geladene Ressourcen, Cookie-Banner, Links und Formulare. Eingegebene Werte werden nicht gelesen.
```

cookies

```
Liest die Namen der Cookies der geprüften Seite und ordnet sie ein. Bei „Erstbesuch simulieren“ löscht die Erweiterung nach Bestätigung die Cookies dieser Seite und ihrer Drittanbieter. Cookie-Inhalte werden nicht ausgewertet.
```

storage

```
Speichert das letzte Prüfergebnis je Tab im Sitzungsspeicher. So muss beim erneuten Öffnen nicht neu geprüft werden. Der Speicher wird beim Schließen des Browsers gelöscht.
```

Host-Berechtigung (optional, `*://*/*`)

```
Optional. Wird nur für „Erweiterte Analyse“ und „Erstbesuch simulieren“ angefragt, jeweils für die geprüfte Domain und ihre Drittanbieter. Nötig, um HttpOnly- und Drittanbieter-Cookies zu lesen und zu löschen. Der Zugriff lässt sich in Chrome jederzeit widerrufen.
```

**Remote-Code:** Nein, ich verwende keinen Remote-Code.

**Datennutzung:** Google verlangt die Angabe auch bei rein lokaler Verarbeitung. Ankreuzen:

- Personenidentifizierbare Informationen (nur bei Spenden über das Ko-fi-Formular im Popup)
- Finanz- und Zahlungsinformationen (nur bei Spenden über das Ko-fi-Formular im Popup)
- Websiteinhalte (Prüfung liest Ressourcen, Banner, Links und Formularaufbau der geöffneten Seite)
- Webprotokoll (Adresse und Titel der geprüften Seite, je Tab bis zum Beenden des Browsers)

Nicht ankreuzen: Authentifizierungsinformationen, Gesundheit, persönliche Kommunikation, Standort, Nutzeraktivität. Die drei Bestätigungen darunter ankreuzen.

**Datenschutzerklärung**

```
https://dsgvo-scanner-erweiterung.vercel.app/datenschutz
```

## Vertrieb

- Sichtbarkeit: Öffentlich
- Regionen: Alle Regionen, oder nur Deutschland, Österreich und die Schweiz
- Händlerstatus: Kein Händler
