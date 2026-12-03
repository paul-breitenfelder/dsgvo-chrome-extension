---
titel: Google Maps auf der Website DSGVO-konform einbinden
beschreibung: Eine eingebettete Google-Maps-Karte überträgt Daten an Google, bevor jemand sie benutzt. So zeigst du deinen Standort trotzdem rechtssicher.
kategorie: Einbettungen
datum: 2026-11-26
dienste: [gmaps, osm]
bild_suche: city map navigation
bild: /img/blog/google-maps-dsgvo.jpg
bild_alt: Nahaufnahme eines alten Stadtplans auf einem Tisch
bild_credit: "Foto: Etienne Girardet auf Unsplash"
bild_quelle: https://unsplash.com/photos/a-close-up-of-a-map-on-a-table-o13boYCGD2M
bild_original: https://images.unsplash.com/photo-1736117705005-84a38031251e
kurz: Eine eingebettete Google-Maps-Karte lädt beim Seitenaufruf Daten von Google. Zeige stattdessen ein statisches Kartenbild mit Link oder lade die Karte erst nach einem Klick.
faq:
  - frage: Ist die Anfahrtskarte nicht ein berechtigtes Interesse?
    antwort: Dass Besucher den Weg finden, ist ein legitimes Ziel. Es lässt sich aber auch mit einem Bild und einem Link erreichen. Weil es mildere Mittel gibt, trägt das berechtigte Interesse die automatische Einbindung in der Regel nicht.
  - frage: Ist OpenStreetMap besser?
    antwort: Die Kacheln von openstreetmap.org kommen ebenfalls von fremden Servern. Datenschutzfreundlicher sind selbst gehostete Kartenkacheln oder ein statisches Kartenbild.
  - frage: Darf ich einen Screenshot von Google Maps verwenden?
    antwort: Google erlaubt Screenshots nur unter Bedingungen, zum Beispiel mit sichtbarer Quellenangabe. Sicherer ist ein selbst erstelltes Kartenbild auf Basis offener Daten.
---

## Was ist das Problem?

Die eingebettete Karte von Google lädt Skripte, Kacheln und Schriften von Google-Servern. Dabei gehen IP-Adresse und Browserdaten an Google, oft auch Cookies. Das passiert schon beim Seitenaufruf, nicht erst bei der Benutzung.

Für Speicherzugriffe auf dem Gerät gilt § 25 TDDDG. Für die Datenübermittlung brauchst du eine Rechtsgrundlage nach Art. 6 DSGVO. Eine Einwilligung liegt beim ersten Aufruf nicht vor.

## So prüfst du deine Website

1. Prüfe die Seite mit der Karte, meist „Kontakt“ oder „Anfahrt“.
2. Meldet der Scanner „Google Maps“ unter den eingebetteten Inhalten, lädt die Karte ohne Einwilligung.
3. Achte auch auf Schriften: Google Maps lädt oft Google Fonts mit.

## So behebst du es

### Statisches Bild mit Link

Die einfachste Lösung: ein Kartenausschnitt als Bild auf deinem Server, darunter ein Link wie „Route in Google Maps öffnen“. Der Link überträgt erst nach dem Klick Daten.

### Karte nach Klick laden

Möchtest du eine interaktive Karte, nutze eine Zwei-Klick-Lösung. Ein Platzhalter erklärt, dass beim Laden Daten an Google gehen. Erst nach dem Klick erscheint die Karte. Consent-Tools bieten dafür fertige Bausteine.

### Adresse als Text

Vergiss nicht die Barrierefreiheit: Schreibe Adresse und Anfahrtsbeschreibung immer zusätzlich als Text auf die Seite.
