---
titel: Google Fonts lokal einbinden – warum und wie
datum: 2026-11-06
tag: Basics
beschreibung: Extern geladene Google Fonts übertragen die IP-Adresse an Google. Das hat 2022 eine Abmahnwelle ausgelöst. So bindest du Schriften sauber ein.
bild: /img/blog/google-fonts-lokal-einbinden.jpg
bild_alt: Hölzerne Druckbuchstaben in einem Setzkasten
bild_credit: Fabio Santaniello Bruun
bild_quelle: https://unsplash.com/photos/Y6tGu-OH8lA
unsplash_id: Y6tGu-OH8lA
bild_original: https://images.unsplash.com/photo-1533226458520-6f71cffeaa6a
---

Google Fonts sind beliebt: kostenlos, hübsch und schnell eingebunden. Die bequemste Variante ist ein Link auf `fonts.googleapis.com`. Genau diese Variante ist das Problem.

## Was dabei passiert

Lädt eine Website die Schrift direkt von Google, baut der Browser jedes Besuchers eine Verbindung zu Google-Servern auf. Dabei wird seine IP-Adresse übertragen. Die IP-Adresse ist ein personenbezogenes Datum. Die Übertragung passiert, bevor der Besucher etwas davon weiß oder zustimmen kann.

Das Landgericht München I hat das im Januar 2022 für unzulässig erklärt (Urteil vom 20.01.2022, Az. 3 O 17493/20). Der Websitebetreiber musste einem Besucher 100 Euro Schadensersatz zahlen. Das Gericht sah kein berechtigtes Interesse, weil sich die Schriften genauso gut lokal einbinden lassen.

Danach verschickten einige Anwälte massenhaft Schreiben mit Zahlungsforderungen. Viele dieser Forderungen waren selbst rechtsmissbräuchlich. Das Risiko bleibt trotzdem: Jede Beschwerde kostet Zeit und Nerven.

## Die Lösung: Schriften selbst hosten

Lade die Schriftdateien herunter und lege sie auf deinen eigenen Server. Am besten im Format WOFF2, das ist klein und wird von allen aktuellen Browsern unterstützt. Binde sie dann per `@font-face` in deinem CSS ein. Für viele Schriften gibt es fertige Pakete, etwa über Fontsource.

Bei WordPress hilft oft ein Plugin, das Google Fonts lokal speichert. Manche Themes haben dafür auch eine eigene Einstellung.

## Versteckte Quellen

Auch wenn dein Theme keine Google Fonts mehr lädt, können sie über andere Wege kommen:

- Page-Builder und Slider-Plugins laden eigene Schriften.
- Eingebettete Google Maps oder reCAPTCHA laden Schriften von Google.
- Ein `preconnect` oder `dns-prefetch` auf `fonts.gstatic.com` baut ebenfalls eine Verbindung auf.

## So prüfst du es

Öffne deine Website, klicke auf den DSGVO-Scanner und nutze „Erstbesuch simulieren“. Taucht „Google Fonts“ unter den Drittanbietern auf, wird noch etwas extern geladen. Der Befund zeigt dir die genaue Adresse, damit du die Quelle findest.
