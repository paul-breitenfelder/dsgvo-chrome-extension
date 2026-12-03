---
titel: Was der DSGVO-Scanner prüft – und was nicht
datum: 2026-11-03
tag: DSGVO-Scanner
beschreibung: Ein Klick, ein Score, konkrete Empfehlungen. Hier steht, welche Bereiche der DSGVO-Scanner abdeckt und wo seine Grenzen liegen.
bild: /img/blog/was-der-dsgvo-scanner-prueft.jpg
bild_alt: Lupe neben einem Laptop auf einer Marmorplatte
bild_credit: MJ Duford
bild_quelle: https://unsplash.com/photos/P_5mirRrg0k
unsplash_id: P_5mirRrg0k
bild_original: https://images.unsplash.com/photo-1743796055664-3473eedab36e
---

Der DSGVO-Scanner ist eine Chrome-Erweiterung. Du öffnest eine Website, klickst auf das Symbol und bekommst nach wenigen Sekunden einen Datenschutz-Score von 0 bis 100. Darunter stehen die einzelnen Befunde, sortiert nach kritisch, Warnung, Hinweis und OK. Jeder Befund erklärt das Problem, nennt eine Lösung und die Rechtsgrundlage.

## Was geprüft wird

**Grundlagen.** Wird die Seite per HTTPS ausgeliefert? Lädt sie trotzdem einzelne Dateien unverschlüsselt nach (Mixed Content)?

**Pflichtangaben.** Gibt es sichtbare Links zu Impressum und Datenschutzerklärung?

**Einwilligung.** Der Scanner erkennt über 20 Consent-Tools, etwa Borlabs, Usercentrics, Cookiebot oder Real Cookie Banner. Er prüft, ob der Banner sichtbar ist, ob es auf der ersten Ebene einen Ablehnen-Button gibt und ob Skripte vorab blockiert werden.

**Drittanbieter.** Rund 60 Dienste werden erkannt, von Google Analytics über Meta Pixel und YouTube bis zu Google Maps, Calendly oder Chat-Widgets. Bei Anbietern außerhalb der EU gibt es einen Hinweis auf die Datenübermittlung in Drittländer.

**Google Fonts, Cookies, Formulare, Header.** Der Scanner findet extern geladene Schriften, ordnet Cookies Diensten und Kategorien zu, prüft Formulare auf unverschlüsselte oder externe Ziele und wertet einige Sicherheits-Header aus.

## Was der Scanner nicht prüfen kann

Der Scanner sieht nur, was im Browser passiert. Er weiß nicht, was der Server mit den Daten macht, ob Verträge zur Auftragsverarbeitung abgeschlossen sind oder ob die Datenschutzerklärung inhaltlich stimmt. Bei Impressum und Datenschutzerklärung prüft er nur, ob ein Link mit passendem Text vorhanden ist.

Er prüft außerdem immer die Seite, die gerade offen ist. Ein Kontaktformular auf einer Unterseite oder ein Tracking-Pixel im Checkout fällt nur auf, wenn du diese Seiten ebenfalls prüfst.

## Wichtig: der Einwilligungsstatus

Hast du auf einer Seite schon auf „Akzeptieren“ geklickt, lädt sie alles. Der Scanner erkennt das und weist darauf hin. Für ein ehrliches Bild nutzt du die Funktion „Erstbesuch simulieren“. Sie löscht Cookies und lädt die Seite neu, so wie sie ein neuer Besucher sieht.

## Fazit

Der DSGVO-Scanner findet in Sekunden die Fehler, die in der Praxis am häufigsten zu Abmahnungen und Beschwerden führen. Er ist ein Werkzeug für die erste Prüfung, keine Rechtsberatung. Bei kritischen Befunden lohnt sich der Blick einer Datenschutzexpertin oder eines Anwalts.
