---
titel: „Erstbesuch simulieren“ — Finder heraus, was deine Website vor der Einwilligung lädt
datum: 2026-11-28
tag: DSGVO-Scanner
beschreibung: Wer die eigene Website prüft, hat das Cookie-Banner meist längst weggeklickt. Diese Funktion zeigt die Seite so, wie sie ein neuer Besucher sieht.
bild: /img/blog/erstbesuch-simulieren.jpg
bild_alt: Serverraum mit Reihen von Serverschränken und blauen Kabeln
bild_credit: Taylor Vick
bild_quelle: https://unsplash.com/photos/aWslrFhs1w4
unsplash_id: aWslrFhs1w4
bild_original: https://images.unsplash.com/photo-1564457461758-8ff96e439e83
entwurf: false
strukturiert: null
---

Ein typisches Szenario: Du prüfst deine eigene Website und alles sieht gut aus. Tatsächlich hast du vor Wochen auf „Alle akzeptieren“ geklickt. Seitdem lädt deine Seite für dich alle Dienste. Welche davon auch neue Besucher ohne Einwilligung trifft, siehst du so nicht.

## Was die Funktion macht

„Erstbesuch simulieren“ stellt den Zustand eines neuen Besuchers her. Nach einer Bestätigung passiert Folgendes:

1. Die Cookies der geprüften Seite und der erkannten Drittanbieter werden gelöscht.
2. Der lokale Speicher und der Sitzungsspeicher der Seite werden geleert.
3. Die Seite wird ohne Cache neu geladen.
4. Der Scanner prüft erneut, ohne auf das Cookie-Banner zu klicken.

Das Ergebnis zeigt, was vor jeder Entscheidung im Banner geladen wird.

## Wie du das Ergebnis liest

Alles, was jetzt unter Drittanbieter auftaucht, wurde ohne Einwilligung geladen. Bei Diensten wie Google Analytics, Meta Pixel oder YouTube ist das ein Problem. Bei technisch notwendigen Diensten, etwa dem Consent-Tool selbst, ist es in Ordnung.

Achte besonders auf Cookies in der Kategorie „Tracking“. Sie dürfen vor der Einwilligung nicht gesetzt sein. Das Cookie, das sich deine Banner-Entscheidung merkt, ist dagegen unbedenklich.

## Gut zu wissen

Die Funktion meldet dich auf der geprüften Seite ab. Wenn dort Dienste wie Google oder Facebook eingebunden sind, kann sie dich auch bei diesen abmelden. Gespeicherte Einstellungen der Seite gehen verloren. Deshalb fragt der Scanner vorher nach.

Andere Speicher wie IndexedDB oder Service Worker bleiben unverändert. Für eine vollständig frische Prüfung kannst du zusätzlich ein Inkognito-Fenster nutzen, wenn du die Erweiterung dort erlaubt hast.

## Wann du die Funktion nutzen solltest

Immer dann, wenn du eine Seite prüfst, die du schon einmal besucht hast. Vor allem nach Änderungen an Plugins, Themes oder dem Cookie-Banner. Ein neues Plugin bringt manchmal einen eigenen Tracker oder eine externe Schrift mit, ohne dass es jemand merkt.
