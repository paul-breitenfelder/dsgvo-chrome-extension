---
titel: jQuery, Bootstrap und Font Awesome aus dem CDN – ein DSGVO-Risiko?
beschreibung: Viele Websites laden Bibliotheken und Icon-Schriften von fremden Servern. Warum das ähnlich wie Google Fonts zu bewerten ist und wie du es löst.
kategorie: Schriftarten
datum: 2026-11-19
dienste: [fontawesome, jsdelivr, cdnjs, unpkg, bootstrapcdn, jquerycdn, gajax, adobefonts]
bild_suche: server network cables
bild: /img/blog/cdn-bibliotheken-dsgvo.jpg
bild_alt: Netzwerk-Switch mit angeschlossenen Ethernet-Kabeln in Nahaufnahme
bild_credit: "Foto: Albert Stoynov auf Unsplash"
bild_quelle: https://unsplash.com/photos/a-close-up-of-a-network-with-wires-connected-to-it-dyUp7WPu5q4
bild_original: https://images.unsplash.com/photo-1691435828932-911a7801adfb
kurz: Wer jQuery, Bootstrap oder Font Awesome von einem CDN lädt, überträgt die IP-Adresse jedes Besuchers an den CDN-Betreiber. Lade die Dateien von deinem eigenen Server, dann ist das Problem gelöst.
faq:
  - frage: Ist ein CDN nicht technisch notwendig?
    antwort: Selten. Dieselben Dateien lassen sich auf dem eigenen Server ausliefern. Der frühere Vorteil eines geteilten Browser-Caches existiert in aktuellen Browsern nicht mehr.
  - frage: Gilt das Google-Fonts-Urteil auch für CDNs?
    antwort: Das Urteil des LG München I betraf Google Fonts. Die Argumentation lässt sich aber übertragen, weil auch hier die IP-Adresse ohne Notwendigkeit an Dritte geht.
  - frage: Was ist mit dem CDN meines Hosters?
    antwort: Ein CDN, das dein Hoster als Auftragsverarbeiter für deine eigene Domain betreibt, ist anders zu bewerten. Dann brauchst du einen Auftragsverarbeitungsvertrag, aber keine Einwilligung.
---

## Was ist das Problem?

Content Delivery Networks wie jsDelivr, cdnjs, unpkg oder das Font-Awesome-Kit liefern Bibliotheken und Icon-Schriften aus. Bindest du sie über die Adresse des CDN ein, lädt jeder Besucher die Datei von dort. Der Betreiber erhält dabei IP-Adresse, Browserdaten und die aufrufende Seite.

Das ist dieselbe Situation wie bei Google Fonts. Weil sich die Dateien ohne Aufwand selbst hosten lassen, ist ein berechtigtes Interesse an der Übertragung schwer zu begründen.

## So prüfst du deine Website

1. Prüfe deine Startseite mit dem Scanner.
2. Einträge unter „CDN / externe Bibliotheken“ zeigen, welche Dateien von fremden Servern kommen.
3. Achte auf Icon-Schriften. Sie kommen oft über ein eingebettetes Kit von Font Awesome.

## So behebst du es

- **Dateien herunterladen:** Lade die benötigte Version von jQuery, Bootstrap oder Font Awesome herunter und lege sie in deinen Asset-Ordner.
- **Einbindung umstellen:** Ersetze die CDN-Adressen in `<script>`- und `<link>`-Tags durch die lokalen Pfade.
- **Ballast entfernen:** Prüfe, ob du die Bibliothek überhaupt noch brauchst. Viele jQuery-Funktionen erledigt modernes JavaScript direkt.
- **Icons als SVG:** Statt einer ganzen Icon-Schrift reichen oft einzelne SVG-Dateien. Das ist schneller und datenschutzfreundlich.
