---
titel: Google Fonts DSGVO-konform einbinden
beschreibung: Warum das Laden von Google Fonts über Googles Server abgemahnt wird und wie du Schriften in wenigen Minuten lokal hostest.
kategorie: Schriftarten
datum: 2026-11-29
dienste: [googlefonts]
bild_suche: typography letters
bild: /img/blog/google-fonts-dsgvo.jpg
bild_alt: Nahaufnahme von Bleisatz-Lettern aus Metall für den Buchdruck
bild_credit: "Foto: Alex Zaj auf Unsplash"
bild_quelle: https://unsplash.com/photos/a-close-up-of-a-number-of-letters-and-numbers-IT3vmbEHNiw
bild_original: https://images.unsplash.com/photo-1634571768025-2494f42f5dfa
kurz: Werden Google Fonts von Googles Servern geladen, erhält Google die IP-Adresse jedes Besuchers. Ohne Einwilligung ist das unzulässig. Hoste die Schriften auf deinem eigenen Server, dann entfällt das Problem vollständig.
faq:
  - frage: Reicht ein Hinweis in der Datenschutzerklärung?
    antwort: Nein. Die Übertragung der IP-Adresse an Google braucht eine Rechtsgrundlage. Ein Hinweis informiert nur darüber, er ersetzt keine Rechtsgrundlage.
  - frage: Darf ich Google Fonts auf meinem eigenen Server hosten?
    antwort: Ja. Die meisten Google Fonts stehen unter der SIL Open Font License oder der Apache-Lizenz. Beide erlauben das Selbsthosten ausdrücklich.
  - frage: Brauche ich für lokal gehostete Schriften einen Cookie-Banner?
    antwort: Nein. Lokal gehostete Schriften setzen keine Cookies und übertragen keine Daten an Dritte. Dafür ist keine Einwilligung nötig.
  - frage: Mein WordPress-Theme lädt Google Fonts automatisch. Was tun?
    antwort: Viele Themes haben eine Option zum lokalen Laden. Fehlt sie, helfen Plugins wie „OMGF“ oder „Local Google Fonts“. Prüfe danach mit dem Scanner, ob wirklich keine Anfrage mehr an fonts.googleapis.com geht.
---

## Was ist das Problem?

Bindest du eine Schrift über `fonts.googleapis.com` ein, lädt der Browser jedes Besuchers die Schriftdatei direkt von Google. Dabei erhält Google automatisch die IP-Adresse. Die IP-Adresse gilt als personenbezogenes Datum.

Das Landgericht München I hat dazu im Januar 2022 entschieden (Az. 3 O 17493/20). Eine Website hatte Google Fonts dynamisch eingebunden. Das Gericht sah darin einen Verstoß gegen das Persönlichkeitsrecht und sprach dem Besucher 100 Euro Schadensersatz zu. Ein berechtigtes Interesse lehnte es ab, weil sich die Schriften auch ohne Verbindung zu Google nutzen lassen.

Danach rollte eine Welle von Abmahnschreiben durch Deutschland. Viele davon waren selbst rechtlich fragwürdig. Das Grundproblem bleibt aber bestehen.

## So prüfst du deine Website

1. Gib deine Adresse oben in den Online-Scanner ein.
2. Steht im Ergebnis „Google Fonts werden extern geladen“, besteht Handlungsbedarf.
3. Prüfe auch Unterseiten. Kontaktformulare, Karten oder Plugins laden Schriften oft nur dort nach. Die Chrome-Erweiterung prüft jede Seite, die du gerade offen hast.

## So behebst du es

Lade die Schriftdateien herunter und lege sie auf deinen eigenen Server. Das Format WOFF2 reicht für alle aktuellen Browser.

```css
@font-face {
  font-family: "Inter";
  src: url("/fonts/inter-latin.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}
```

Entferne danach jede Einbindung von `fonts.googleapis.com` und `fonts.gstatic.com`. Das betrifft `<link>`-Tags im Kopf der Seite, `@import` in CSS-Dateien und Einstellungen in Theme oder Page-Builder.

### Tipps für typische Systeme

- **WordPress:** Theme-Option „Schriften lokal laden“ aktivieren oder ein Plugin für lokale Schriften nutzen.
- **Elementor:** Unter Einstellungen › Erweitert die Option für Google Fonts auf „Lokal“ stellen.
- **Wix, Jimdo, Squarespace:** Hier liegt die Einbindung beim Anbieter. Prüfe im Scanner, ob Schriften trotzdem von Google kommen, und frag im Zweifel beim Support nach.

## Wie ist es mit Adobe Fonts?

Für Adobe Fonts gilt dasselbe Prinzip. Die Schriften kommen von Adobe-Servern in den USA. Ohne Einwilligung ist das genauso riskant. Lokal hosten darfst du Adobe Fonts in der Regel nicht, weil die Lizenz das ausschließt. Weiche deshalb auf frei lizenzierte Schriften aus.
