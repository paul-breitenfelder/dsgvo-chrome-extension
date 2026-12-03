---
titel: Google Ads Conversion-Tracking DSGVO-konform einrichten
beschreibung: Conversion-Tracking, Remarketing und Consent Mode. Wann Google Ads auf deiner Website Daten sammelt und wie du es erst nach der Einwilligung startest.
kategorie: Marketing
datum: 2026-11-30
dienste: [gads]
bild_suche: online advertising laptop
bild: /img/blog/google-ads-conversion-tracking-dsgvo.jpg
bild_alt: Laptop und Kaffeetasse auf einem Arbeitsschreibtisch
bild_credit: "Foto: David Kristianto auf Unsplash"
bild_quelle: https://unsplash.com/photos/coffee-and-a-laptop-sit-on-a-work-desk-8MFiSQGQRVE
bild_original: https://images.unsplash.com/photo-1750322769147-6ae0d3fceb86
kurz: Das Conversion-Tracking von Google Ads setzt Cookies und schickt Daten an Google. Es darf erst nach einer Einwilligung laden. Koppel alle Google-Ads-Tags an dein Consent-Tool und prüfe, was vor dem Klick auf „Akzeptieren“ passiert.
faq:
  - frage: Reicht der Consent Mode als Einwilligung?
    antwort: Nein. Der Consent Mode holt keine Einwilligung ein. Er gibt nur die Entscheidung aus deinem Banner an die Google-Tags weiter. Du brauchst also weiterhin ein Consent-Tool mit echter Wahlmöglichkeit.
  - frage: Ist Google unter dem Data Privacy Framework zertifiziert?
    antwort: Ja, Google LLC ist zertifiziert. Das regelt aber nur die Übermittlung in die USA. Die Einwilligung für Cookies und Tracking auf deiner Seite ersetzt es nicht. Den aktuellen Stand siehst du unter dataprivacyframework.gov.
  - frage: Darf ich Conversions ohne Einwilligung zählen, wenn ich keine Werbung personalisiere?
    antwort: Auch das reine Zählen greift in der Regel auf das Endgerät zu und überträgt Daten an Google. Ohne Einwilligung ist das riskant. Zähle Anfragen oder Bestellungen lieber in deinem eigenen System.
  - frage: Was ist mit „Erweiterten Conversions“?
    antwort: Dabei schickst du gehashte E-Mail-Adressen oder Telefonnummern an Google. Gehashte Daten bleiben personenbezogen. Nutze die Funktion nur mit Einwilligung und erwähne sie in der Datenschutzerklärung.
---

## Was ist das Problem?

Wer Google Ads schaltet, will wissen, welche Anzeige zu einer Anfrage oder einem Kauf geführt hat. Dafür baust du ein Conversion-Tag auf deiner Website ein. Oft kommt noch ein Remarketing-Tag dazu.

Beide Tags laden Skripte von Google. Typische Adressen sind `googleadservices.com`, `googlesyndication.com` und `doubleclick.net`. Der Browser schickt dabei IP-Adresse, Browserdaten und die besuchte Seite an Google. Außerdem setzt das Tag Cookies wie `_gcl_au`. Darin steht eine Kennung, über die Google den Klick auf die Anzeige mit dem späteren Besuch verbindet.

Das Speichern und Auslesen solcher Kennungen braucht nach § 25 TDDDG eine Einwilligung. Die Weitergabe an Google braucht zusätzlich eine Rechtsgrundlage nach Art. 6 DSGVO. Für Werbung ist das in der Praxis die Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO. Ein berechtigtes Interesse an Werbeerfolgsmessung reicht dafür in der Regel nicht.

Ein häufiger Fehler ist das Tag, das direkt im Quelltext steht. Es lädt dann bei jedem Seitenaufruf, egal was der Besucher im Banner wählt.

## So prüfst du deine Website

1. Gib die Adresse deiner Startseite in den Online-Scanner ein. Er prüft die Seite so, wie ein neuer Besucher sie sieht, also ohne Einwilligung.
2. Steht unter „Marketing / Werbung“ der Eintrag „Google Ads / DoubleClick“, lädt Google Ads bereits vor der Einwilligung.
3. Ein Cookie wie `_gcl_au` unter „Tracking-/Marketing-Cookies“ ist ein weiteres Zeichen.
4. Prüfe auch Danke-Seiten nach Formular oder Bestellung. Dort sitzt das eigentliche Conversion-Tag.
5. Öffne deine Seite in Chrome, lehne im Banner alles ab und starte die Prüfung mit der Chrome-Erweiterung. Taucht Google Ads dann noch auf, lädt das Tag trotz Ablehnung.

## So behebst du es

### Tags an die Einwilligung koppeln

Lade alle Google-Ads-Tags nur über dein Consent-Tool. Ordne sie der Kategorie Marketing zu. Steht der Code fest im Theme oder in einem Plugin, entferne ihn dort und binde ihn neu über das Consent-Tool ein.

Nutzt du den Google Tag Manager, muss jeder Trigger für Google Ads an die Einwilligung gebunden sein. Mehr dazu findest du im Artikel [Google Tag Manager DSGVO-konform nutzen](/de/blog/google-tag-manager-dsgvo).

### Consent Mode richtig einstellen

Google verlangt für Nutzer im EWR den Consent Mode in Version 2, wenn du Remarketing und personalisierte Werbung nutzen willst. Es gibt zwei Varianten:

- **Basic:** Die Tags laden erst nach der Einwilligung. Vorher geht nichts an Google.
- **Advanced:** Die Tags laden sofort und senden ohne Einwilligung sogenannte cookielose Pings. Auch dabei erhält Google die IP-Adresse und Informationen über den Besuch.

Die Basic-Variante ist datenschutzrechtlich die sichere Wahl. Bei Advanced fließen Daten, bevor der Besucher entschieden hat.

### Banner und Datenschutzerklärung prüfen

Dein Banner braucht auf der ersten Ebene einen gleichwertigen Button zum Ablehnen. Vorangekreuzte Kästchen sind keine wirksame Einwilligung. Das hat der EuGH im Fall Planet49 entschieden (Urteil vom 1. Oktober 2019, C-673/17).

Nenne Google Ads in der Datenschutzerklärung nach Art. 13 DSGVO. Beschreibe Zweck, Rechtsgrundlage, Speicherdauer der Cookies und die Übermittlung in die USA.
