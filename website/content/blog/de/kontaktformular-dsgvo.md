---
titel: Kontaktformular DSGVO-konform gestalten
beschreibung: Für ein Kontaktformular brauchst du keine Einwilligungs-Checkbox. Worauf es wirklich ankommt, von HTTPS über Pflichtfelder bis zum Hinweis auf den Datenschutz.
kategorie: Formulare
datum: 2026-11-30
dienste: []
bild_suche: mailbox letters
kurz: Ein Kontaktformular muss verschlüsselt senden, darf nur die nötigen Angaben verlangen und sollte auf die Datenschutzerklärung verweisen. Eine Pflicht-Checkbox zur Einwilligung ist nicht nötig, denn wer anfragt, will eine Antwort.
faq:
  - frage: Muss ich eine Checkbox „Ich stimme der Datenschutzerklärung zu“ einbauen?
    antwort: Nein. Die Verarbeitung einer Anfrage stützt sich in der Regel auf die Vertragsanbahnung oder auf ein berechtigtes Interesse. Eine Einwilligung brauchst du dafür nicht. Ein klarer Hinweis mit Link zur Datenschutzerklärung reicht.
  - frage: Schadet eine solche Checkbox?
    antwort: Sie ist überflüssig und kann verwirren. Wenn du die Verarbeitung auf eine Einwilligung stützt, kann der Besucher sie jederzeit widerrufen. Dann musst du die Anfrage unter Umständen löschen, obwohl du sie noch brauchst.
  - frage: Welche Felder darf ich zur Pflicht machen?
    antwort: Nur die, die du für die Antwort brauchst. Meist sind das eine E-Mail-Adresse und die Nachricht. Name, Telefonnummer oder Firma kannst du als freiwillige Felder anbieten.
  - frage: Wie lange darf ich Anfragen speichern?
    antwort: So lange, wie du sie für die Bearbeitung brauchst. Ist die Anfrage erledigt und gibt es keine Aufbewahrungspflicht, etwa aus dem Handels- oder Steuerrecht, lösche sie.
---

## Was ist das Problem?

Fast jede Website hat ein Kontaktformular. Dabei geben Besucher persönliche Daten ein: Name, E-Mail-Adresse und oft eine Nachricht mit privaten Details. Damit gelten die Regeln der DSGVO.

Viele Formulare scheitern an Grundlagen. Sie senden unverschlüsselt, fragen zu viel ab oder schicken die Daten an einen Drittanbieter, ohne dass jemand davon weiß. Andere setzen auf eine Pflicht-Checkbox zur Einwilligung, die gar nicht nötig ist.

## So prüfst du deine Website

1. Gib die Adresse deiner Kontaktseite in den Online-Scanner ein.
2. Meldet der Scanner „Formular sendet unverschlüsselt (HTTP)“, gehen die Eingaben ungeschützt durchs Netz.
3. Meldet er „Formulardaten gehen an Drittanbieter“, landen die Eingaben bei einem externen Dienst. Dann brauchst du mit diesem einen Vertrag.
4. Steht im Ergebnis „Formulare verweisen auf den Datenschutz“, ist der Hinweis auf die Datenschutzerklärung vorhanden.
5. Die Chrome-Erweiterung prüft auch Formulare, die erst nach einem Klick erscheinen, etwa in einem Pop-up.

## So behebst du es

### HTTPS für die ganze Website

Art. 32 DSGVO verlangt eine angemessene Sicherheit bei der Verarbeitung. Für ein Formular heißt das: Die Seite und das Ziel des Formulars müssen per HTTPS laufen. Ein kostenloses Zertifikat, etwa von Let’s Encrypt, bieten fast alle Hoster an. Leite alle Aufrufe per HTTP dauerhaft auf HTTPS um.

### Nur abfragen, was du brauchst

Die DSGVO verlangt Datenminimierung (Art. 5 Abs. 1 lit. c DSGVO). Mach nur die Felder zur Pflicht, die du für eine Antwort wirklich brauchst. Das sind meist E-Mail-Adresse und Nachricht. Alles andere bietest du als freiwillige Angabe an und kennzeichnest es entsprechend.

### Hinweis auf die Datenschutzerklärung

Du musst Besucher informieren, was mit ihren Daten passiert (Art. 13 DSGVO). Dafür reicht ein kurzer Satz direkt am Formular, etwa:

> Wir verwenden deine Angaben nur, um deine Anfrage zu beantworten. Mehr dazu in unserer Datenschutzerklärung.

In der Datenschutzerklärung selbst beschreibst du Zweck, Rechtsgrundlage und Speicherdauer.

### Keine Pflicht-Checkbox nötig

Wer dir schreibt, will eine Antwort. Geht es um ein Angebot oder einen Auftrag, ist die Rechtsgrundlage die Vertragsanbahnung (Art. 6 Abs. 1 lit. b DSGVO). Bei allgemeinen Anfragen ist es dein berechtigtes Interesse, sie zu beantworten (Art. 6 Abs. 1 lit. f DSGVO). Eine Einwilligung brauchst du in beiden Fällen nicht.

Anders ist es, wenn du die Daten für etwas anderes nutzen willst, etwa für einen Newsletter. Dafür brauchst du eine eigene, freiwillige Einwilligung. Die Checkbox dafür darf nicht vorausgewählt und nicht Pflicht sein.

### Spamschutz ohne Datenübermittlung

Viele Formulare nutzen Google reCAPTCHA gegen Spam. Das überträgt Daten an Google und braucht in der Regel eine Einwilligung. Ein verstecktes Honeypot-Feld oder ein datenschutzfreundlicher Dienst schützt ebenso. Mehr dazu im Artikel zu [Google reCAPTCHA](/de/blog/google-recaptcha-dsgvo).

### Formulardienste und E-Mail

Nutzt du einen externen Formulardienst, schließe einen Auftragsverarbeitungsvertrag nach Art. 28 DSGVO. Das gilt auch für deinen E-Mail-Anbieter, über den die Anfragen eingehen. Lösche Anfragen, wenn sie erledigt sind und keine Aufbewahrungspflicht besteht.
