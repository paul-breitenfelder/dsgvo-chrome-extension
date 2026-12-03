---
titel: Newsletter mit Mailchimp oder Brevo DSGVO-konform anmelden
beschreibung: Double-Opt-in, Anmeldeformular, Tracking und Auftragsverarbeitung. Worauf du bei Newslettern mit Mailchimp oder Brevo achten musst.
kategorie: Formulare
datum: 2026-11-25
dienste: [mailchimp, brevo]
bild_suche: email inbox laptop
bild: /img/blog/newsletter-mailchimp-brevo-dsgvo.jpg
bild_alt: Weißer Briefumschlag mit Schleife und Bleistift auf hellem Holz
bild_credit: "Foto: Joanna Kosinska auf Unsplash"
bild_quelle: https://unsplash.com/photos/white-envelop-and-gray-pencil-on-white-panel-LbMy35NyCNg
bild_original: https://images.unsplash.com/photo-1494426383302-7b9d36a1a028
kurz: Für einen Newsletter brauchst du eine nachweisbare Einwilligung, am besten per Double-Opt-in. Das Anmeldeformular sollte keine Tracking-Skripte vor der Einwilligung laden. Mit Mailchimp oder Brevo brauchst du außerdem einen Auftragsverarbeitungsvertrag.
faq:
  - frage: Ist Double-Opt-in Pflicht?
    antwort: Die DSGVO schreibt das Verfahren nicht ausdrücklich vor. Du musst die Einwilligung aber nachweisen können. In Deutschland gilt Double-Opt-in dafür als üblicher Standard.
  - frage: Darf ich ein Gratis-E-Book nur gegen Newsletter-Anmeldung anbieten?
    antwort: Das ist umstritten. Art. 7 Abs. 4 DSGVO verlangt, dass die Einwilligung freiwillig ist. Sag klar, dass die Anmeldung der Preis für das E-Book ist, und lass dich im Zweifel beraten.
  - frage: Ist Brevo datenschutzfreundlicher als Mailchimp?
    antwort: Brevo sitzt in Frankreich, Mailchimp in den USA. Bei Mailchimp kommt deshalb die Übermittlung in die USA dazu. Ob der Anbieter aktuell unter dem EU-US Data Privacy Framework zertifiziert ist, prüfst du unter dataprivacyframework.gov. Einen Auftragsverarbeitungsvertrag brauchst du bei beiden.
  - frage: Darf ich Öffnungen und Klicks messen?
    antwort: Wenn du Öffnungen und Klicks einzelnen Empfängern zuordnest, solltest du darüber bei der Anmeldung informieren und dafür eine Einwilligung einholen. Alternativ schaltest du das Tracking im Tool ab.
---

## Was ist das Problem?

Ein Newsletter ist schnell eingerichtet. Formular von Mailchimp oder Brevo einbetten, fertig. Datenschutzrechtlich gibt es aber drei Baustellen: die Einwilligung, das Formular selbst und die Verarbeitung beim Anbieter.

**Die Einwilligung.** Werbe-E-Mails darfst du nur mit vorheriger Einwilligung schicken. Das folgt aus Art. 6 Abs. 1 lit. a DSGVO und zusätzlich aus dem Wettbewerbsrecht (UWG). Nach Art. 7 Abs. 1 DSGVO musst du die Einwilligung nachweisen können. Gibt jemand eine fremde E-Mail-Adresse ein, hast du keinen Nachweis. Deshalb gilt das Double-Opt-in-Verfahren als Standard. Der Empfänger bestätigt die Anmeldung über einen Link in einer E-Mail.

**Das Formular.** Viele eingebettete Formulare laden Skripte vom Anbieter. Mailchimp lädt etwa Dateien von `chimpstatic.com`, Brevo von eigenen Domains. Dabei geht die IP-Adresse jedes Besuchers an den Anbieter, auch wenn sich niemand anmeldet. Manche Skripte setzen außerdem Cookies für Pop-ups oder Marketing-Automation. Dafür brauchst du eine Einwilligung nach § 25 TDDDG.

**Die Verarbeitung.** Mailchimp oder Brevo speichern deine Empfängerliste und verschicken die E-Mails in deinem Auftrag. Dafür brauchst du einen Auftragsverarbeitungsvertrag nach Art. 28 DSGVO. Mailchimp gehört zu einem US-Unternehmen. Für Übermittlungen in die USA gelten die Regeln der Art. 44 ff. DSGVO. Brevo sitzt in Frankreich, hier entfällt dieser Punkt im Grundsatz.

## So prüfst du deine Website

1. Gib die Adresse der Seite mit dem Anmeldeformular in den Online-Scanner ein.
2. Steht unter „Marketing / Werbung“ der Eintrag „Mailchimp“ oder „Brevo (Sendinblue)“, lädt ein Skript des Anbieters vor der Einwilligung.
3. Steht „Formulardaten gehen an Drittanbieter“ im Ergebnis, sendet das Formular direkt an den Anbieter. Das ist zulässig, gehört aber in die Datenschutzerklärung.
4. Prüfe auch Seiten mit Pop-ups. Sie laden das Skript oft auf jeder Seite.
5. Mit der Chrome-Erweiterung prüfst du die Seite, die du gerade offen hast, auch hinter einem Login.

## So behebst du es

### Double-Opt-in einschalten

Aktiviere in Mailchimp oder Brevo die Bestätigungs-E-Mail. Beide Tools speichern Zeitpunkt und Bestätigung. Diese Daten sind dein Nachweis. Lösche Anmeldungen, die nie bestätigt wurden.

### Formular schlank halten

- **Nur die E-Mail-Adresse als Pflichtfeld.** Weitere Angaben wie den Vornamen machst du freiwillig.
- **Klarer Text.** Sag, was der Newsletter enthält und wie oft er kommt. Verweise auf die Datenschutzerklärung und auf die Abmeldung.
- **Keine vorangekreuzten Kästchen.** Eine Einwilligung muss aktiv erteilt werden.

### Skripte vermeiden

Am saubersten ist ein schlichtes HTML-Formular ohne Skript des Anbieters. Noch besser: Dein Server nimmt die Anmeldung an und übergibt sie per Schnittstelle an Mailchimp oder Brevo. Dann lädt beim Seitenaufruf nichts vom Anbieter.

Brauchst du Pop-ups oder Website-Tracking für Marketing-Automation, lade die Skripte nur über dein Consent-Tool.

### Verträge und Datenschutzerklärung

Schließe den Auftragsverarbeitungsvertrag im Konto des Anbieters ab. Nenne den Dienst in der Datenschutzerklärung nach Art. 13 DSGVO. Beschreibe Double-Opt-in, Protokollierung, Tracking in den E-Mails und die Abmeldung.
