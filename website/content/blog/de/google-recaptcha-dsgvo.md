---
titel: Google reCAPTCHA und datenschutzfreundliche Alternativen
beschreibung: reCAPTCHA wertet das Verhalten von Besuchern aus und schickt die Daten an Google. Welche Alternativen Formulare ohne Einwilligung schützen.
kategorie: Formulare
datum: 2026-11-25
dienste: [recaptcha]
bild_suche: contact form laptop
bild: /img/blog/google-recaptcha-dsgvo.jpg
bild_alt: Zwei Hände tippen auf der Tastatur eines Laptops
bild_credit: "Foto: MJ Duford auf Unsplash"
bild_quelle: https://unsplash.com/photos/person-types-on-a-laptop-keyboard-IycCT_RlBNQ
bild_original: https://images.unsplash.com/photo-1743796055624-128a2f3fa290
kurz: reCAPTCHA sammelt Geräte- und Verhaltensdaten und sendet sie an Google. Das braucht eine Einwilligung. Datenschutzfreundliche Alternativen wie Friendly Captcha oder ein Honeypot-Feld schützen Formulare ohne diese Hürde.
faq:
  - frage: Ist Spamschutz kein berechtigtes Interesse?
    antwort: Spamschutz ist ein legitimes Ziel. Weil es Lösungen ohne Datenübermittlung an Google gibt, halten viele Datenschützer reCAPTCHA ohne Einwilligung trotzdem für unzulässig.
  - frage: Ist reCAPTCHA v3 unsichtbar und damit unproblematisch?
    antwort: Im Gegenteil. Version 3 läuft oft auf allen Seiten im Hintergrund und bewertet jede Bewegung. Gerade das ist datenschutzrechtlich heikel.
  - frage: Was ist ein Honeypot?
    antwort: Ein verstecktes Formularfeld, das Menschen nicht sehen. Bots füllen es aus und verraten sich so. Das funktioniert ohne Drittanbieter und ohne Einwilligung.
---

## Was ist das Problem?

Google reCAPTCHA unterscheidet Menschen von Bots, indem es Gerät und Verhalten auswertet: Mausbewegungen, Browserdaten, Cookies von Google-Konten. Diese Daten gehen an Google. Version 3 läuft dabei häufig auf jeder Seite der Website, nicht nur am Formular.

Für das Auslesen von Geräteinformationen brauchst du nach § 25 TDDDG eine Einwilligung. Ein Formular, das erst nach einer Einwilligung funktioniert, ist für Besucher aber umständlich.

## So prüfst du deine Website

1. Prüfe die Startseite und die Kontaktseite mit dem Scanner.
2. Erscheint „Google reCAPTCHA“ unter „Captcha / Bot-Schutz“, lädt der Dienst ohne Einwilligung.
3. Taucht reCAPTCHA schon auf der Startseite auf, lädt es vermutlich auf allen Seiten.

## So behebst du es

- **Friendly Captcha:** Ein Anbieter aus Deutschland, der ohne Cookies und ohne Tracking arbeitet. Der Browser löst eine kleine Rechenaufgabe.
- **Honeypot und Zeitprüfung:** Ein verstecktes Feld plus eine Mindestzeit fürs Ausfüllen hält viele einfache Bots ab. Für WordPress gibt es dafür Plugins wie Antispam Bee.
- **reCAPTCHA nur nach Einwilligung:** Wenn du bei reCAPTCHA bleibst, lade es nur auf der Formularseite und erst nach Zustimmung. Biete eine Ausweichmöglichkeit an, etwa die E-Mail-Adresse.
