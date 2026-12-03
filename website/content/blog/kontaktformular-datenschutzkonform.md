---
titel: 'How-To: Kontaktformulare datenschutzkonform umsetzen'
datum: 2026-11-26
tag: Basics
beschreibung: Verschlüsselung, wenige Pflichtfelder, ein klarer Datenschutzhinweis und Spamschutz ohne Google. So baust du ein Kontaktformular, das die DSGVO einhält.
bild: /img/blog/kontaktformular-datenschutzkonform.jpg
bild_alt: Geöffnete Briefumschläge auf einem Stapel
bild_credit: sue hughes
bild_quelle: https://unsplash.com/photos/toQNPpuDuwI
unsplash_id: toQNPpuDuwI
bild_original: https://images.unsplash.com/photo-1559057287-ce0f595679a8
entwurf: false
strukturiert: null
---

Ein Kontaktformular sammelt personenbezogene Daten: mindestens einen Namen und eine E-Mail-Adresse, oft mehr. Damit gelten die Regeln der DSGVO. Die gute Nachricht: Ein sauberes Formular ist nicht kompliziert.

## 1. Nur über HTTPS

Formulardaten müssen verschlüsselt übertragen werden. Das verlangt Art. 32 DSGVO. Die Seite mit dem Formular und die Adresse, an die es sendet, brauchen HTTPS. Ein Formular, das an eine `http://`-Adresse sendet, ist ein kritischer Fehler.

## 2. Nur fragen, was du brauchst

Nach dem Grundsatz der Datenminimierung (Art. 5 Abs. 1 lit. c DSGVO) sind nur die Felder Pflicht, die du für die Antwort wirklich brauchst. Meist sind das E-Mail-Adresse und Nachricht, oft noch der Name. Telefonnummer, Anschrift oder Geburtsdatum sind freiwillig oder gehören gar nicht ins Formular.

## 3. Keine Einwilligungs-Checkbox nötig

Viele Formulare verlangen ein Häkchen bei „Ich willige in die Datenverarbeitung ein“. Das ist in der Regel nicht nötig. Wer dir schreibt, will eine Antwort. Die Verarbeitung stützt sich dann auf Art. 6 Abs. 1 lit. b oder f DSGVO. Eine Einwilligung kann sogar schaden, weil sie jederzeit widerrufen werden kann.

Wichtig ist stattdessen ein kurzer Hinweis direkt am Formular, wofür die Daten genutzt werden, mit einem Link zur Datenschutzerklärung.

## 4. Spamschutz ohne Google

Google reCAPTCHA überträgt Daten an Google und braucht eine Einwilligung. Es geht auch ohne: Ein sogenanntes Honeypot-Feld ist für Menschen unsichtbar, wird von Bots aber ausgefüllt. Solche Anfragen werden verworfen. Für die meisten Websites reicht das.

## 5. Weg der Daten kennen

Wohin geht die Nachricht nach dem Absenden? Nutzt du einen externen Formulardienst oder einen Mailversand-Anbieter, brauchst du einen Vertrag zur Auftragsverarbeitung. In die Datenschutzerklärung gehören der Zweck, die Rechtsgrundlage, die Empfänger und wie lange du die Nachrichten aufbewahrst. Lösche Anfragen, sobald sie erledigt sind und keine Aufbewahrungspflicht besteht.

## So prüfst du es

Der DSGVO-Scanner prüft Formulare auf unverschlüsselte Ziele, auf den Versand an Drittanbieter und auf einen fehlenden Datenschutzhinweis. Das Kontaktformular dieser Website ist übrigens nach genau diesen Regeln gebaut.
