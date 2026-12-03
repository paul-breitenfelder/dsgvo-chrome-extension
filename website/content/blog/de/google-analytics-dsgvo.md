---
titel: Google Analytics 4 und die DSGVO
beschreibung: Wann Google Analytics 4 erlaubt ist, warum es nie vor der Einwilligung laden darf und was der Consent Mode wirklich bewirkt.
kategorie: Analyse
datum: 2026-11-28
dienste: [ga]
bild_suche: analytics dashboard laptop
bild: /img/blog/google-analytics-dsgvo.jpg
bild_alt: Laptop-Bildschirm mit Diagrammen und Kennzahlen eines Analyse-Dashboards
bild_credit: "Foto: Luke Chesser auf Unsplash"
bild_quelle: https://unsplash.com/photos/graphs-of-performance-analytics-on-a-laptop-screen-JKUTrJ4vK00
bild_original: https://images.unsplash.com/photo-1551288049-bebda4e38f71
kurz: Google Analytics 4 setzt Cookies und überträgt Nutzungsdaten an Google. Das Tool darf erst laden, wenn Besucher aktiv eingewilligt haben. Wer ohne Banner auskommen will, wechselt auf eine cookielose Alternative.
faq:
  - frage: Anonymisiert GA4 die IP-Adresse nicht automatisch?
    antwort: GA4 speichert laut Google keine vollständigen IP-Adressen. Das ändert aber nichts an der Einwilligungspflicht. Die Cookies und die Datenübertragung beim Laden bleiben.
  - frage: Ist Google Analytics seit dem Data Privacy Framework wieder erlaubt?
    antwort: Das EU-US Data Privacy Framework regelt die Übermittlung in die USA. Die Einwilligung nach § 25 TDDDG für Cookies und Geräte-Zugriffe ersetzt es nicht.
  - frage: Was bringt der Google Consent Mode?
    antwort: Der Consent Mode steuert, was Google-Tags ohne Einwilligung tun. Im erweiterten Modus senden sie trotzdem Signale an Google. Viele Datenschützer halten das ohne Einwilligung für unzulässig. Sicher ist nur der Basismodus, bei dem vor der Einwilligung nichts lädt.
  - frage: Muss ich Google Analytics in der Datenschutzerklärung nennen?
    antwort: Ja. Nenne Anbieter, Zweck, Rechtsgrundlage, Speicherdauer und die Übermittlung in die USA.
---

## Was ist das Problem?

Google Analytics 4 setzt Cookies wie `_ga` und `_ga_<ID>` und schickt Informationen über den Besuch an Google. Das Speichern und Auslesen solcher Kennungen auf dem Gerät erlaubt § 25 TDDDG nur mit Einwilligung. Ausnahme ist, was für den gewünschten Dienst unbedingt nötig ist. Reichweitenmessung gehört nicht dazu.

Mehrere europäische Aufsichtsbehörden haben den Einsatz von Google Analytics in den Jahren 2022 und 2023 beanstandet, darunter die Behörden in Österreich und Frankreich. Damals ging es vor allem um den Datentransfer in die USA. Mit dem Data Privacy Framework von 2023 hat sich diese Frage entschärft. Die Einwilligungspflicht für Cookies blieb unverändert.

## So prüfst du deine Website

1. Starte den Online-Scanner. Er öffnet deine Seite wie ein Erstbesucher, also ohne gespeicherte Einwilligung.
2. Meldet das Ergebnis „Analyse / Tracking geladen“ oder Cookies wie `_ga`, lädt Analytics schon vor der Zustimmung.
3. Zeigt der Scanner einen sichtbaren Banner und trotzdem GA-Cookies, ist die Einbindung falsch konfiguriert.

## So behebst du es

- **Laden blockieren:** Analytics darf erst nach dem Klick auf „Akzeptieren“ geladen werden. Consent-Tools wie Borlabs, Usercentrics oder Cookiebot übernehmen das, wenn du das Skript dort als einwilligungspflichtig hinterlegst.
- **Consent Mode im Basismodus:** Ohne Einwilligung werden die Google-Tags gar nicht geladen. Die Hochrechnung fehlender Daten durch Google entfällt dann, dafür bist du auf der sicheren Seite.
- **Ablehnen gleichwertig anbieten:** Der Banner braucht einen „Ablehnen“-Button auf der ersten Ebene, genauso sichtbar wie „Akzeptieren“.

## Die Alternative ohne Banner

Brauchst du nur Besucherzahlen, Quellen und Top-Seiten, reicht ein cookieloses Tool. Plausible, Matomo ohne Cookies oder Pirsch arbeiten ohne Kennungen auf dem Gerät. Damit entfällt in der Regel die Einwilligung. Ein Hinweis in der Datenschutzerklärung bleibt Pflicht.
