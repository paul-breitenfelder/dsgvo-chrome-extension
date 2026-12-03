---
titel: Pinterest Tag und Merken-Button DSGVO-konform nutzen
beschreibung: Pinterest Tag, Merken-Button und eingebettete Pins laden Daten von Pinterest. So prüfst du deine Website und baust beides datenschutzfreundlich ein.
kategorie: Marketing
datum: 2026-11-27
dienste: [pinterest]
bild_suche: mood board inspiration
bild: /img/blog/pinterest-tag-dsgvo.jpg
bild_alt: Weißer Schreibtisch mit Bildern und Pflanze als Inspirationswand
bild_credit: "Foto: Jovan Vasiljević auf Unsplash"
bild_quelle: https://unsplash.com/photos/a-white-desk-topped-with-pictures-and-hats-e4kruOZB9cw
bild_original: https://images.unsplash.com/photo-1687731216321-8265eacdc6ca
kurz: Der Pinterest Tag schickt Besuchsdaten an Pinterest und setzt Cookies. Er braucht eine Einwilligung. Auch der offizielle Merken-Button lädt Skripte von Pinterest. Ersetze ihn durch einen einfachen Link.
faq:
  - frage: Ich nutze nur den Merken-Button, keine Werbung. Ist das ein Problem?
    antwort: Ja. Das offizielle Skript für den Button lädt beim Seitenaufruf Dateien von Pinterest. Dabei geht die IP-Adresse an Pinterest. Ein einfacher Link mit eigenem Symbol vermeidet das.
  - frage: Darf ich Bilder von Pinterest auf meiner Seite zeigen?
    antwort: Eingebettete Pins laden Bilder und Skripte von Pinterest-Servern. Zeige sie erst nach einem Klick oder verlinke auf den Pin. Eigene Bilder lädst du einfach von deinem Server.
  - frage: Wohin gehen die Daten?
    antwort: Für Nutzer in der EU ist Pinterest Europe in Irland zuständig. Daten können auch an Pinterest in den USA gehen. Ob der Anbieter unter dem EU-US Data Privacy Framework zertifiziert ist, prüfst du unter dataprivacyframework.gov.
---

## Was ist das Problem?

Pinterest ist für viele Shops, Blogs und Kreativbetriebe ein wichtiger Kanal. Auf der Website tauchen dabei meist drei Dinge auf: der Pinterest Tag für Werbung, der Merken-Button und eingebettete Pins oder Boards.

Der **Pinterest Tag** lädt ein Skript von `s.pinimg.com` und sendet Ereignisse an `ct.pinterest.com`. Dabei gehen IP-Adresse, Browserdaten, die besuchte Seite und Kennungen an Pinterest. Der Tag setzt Cookies wie `_pin_unauth` oder `_epik`. Pinterest nutzt die Daten, um Conversions zu messen und Zielgruppen für Anzeigen zu bilden. Mit dem erweiterten Abgleich können zusätzlich gehashte E-Mail-Adressen übertragen werden.

Der **Merken-Button** und **eingebettete Pins** laden Skripte und Bilder von `assets.pinterest.com` und `s.pinimg.com`. Schon das reicht, damit die IP-Adresse jedes Besuchers bei Pinterest ankommt. Das passiert, bevor jemand auf den Button klickt.

Für Cookies und Kennungen brauchst du nach § 25 TDDDG eine Einwilligung. Für die Übermittlung an Pinterest brauchst du eine Rechtsgrundlage nach Art. 6 DSGVO. Bei Werbung ist das die Einwilligung. Für das Erheben auf deiner Website bist du mit Pinterest gemeinsam verantwortlich im Sinne von Art. 26 DSGVO.

## So prüfst du deine Website

1. Gib deine Adresse in den Online-Scanner ein.
2. Erscheint unter „Marketing / Werbung“ der Eintrag „Pinterest Tag“, lädt der Tag, der Button oder ein Pin vor der Einwilligung. Der Scanner fasst alle drei unter diesem Namen zusammen.
3. Achte unter den Cookies auf `_pin_unauth`, `_epik` oder Namen mit `_pinterest_`.
4. Prüfe Blogbeiträge und Produktseiten. Plugins für Teilen-Buttons fügen den Merken-Button oft nur dort ein.
5. Mit der Chrome-Erweiterung prüfst du jede Unterseite, die du gerade offen hast. Lehne im Banner alles ab und prüfe erneut.

## So behebst du es

### Pinterest Tag nur nach Einwilligung

Lade den Tag ausschließlich über dein Consent-Tool in der Kategorie Marketing. Entferne feste Einbindungen aus Theme, Shop-Plugin oder Tag Manager. Nutzt du den Google Tag Manager, binde den Trigger an die Marketing-Einwilligung.

Auch die Conversions API von Pinterest braucht eine Rechtsgrundlage. Dass die Daten vom Server statt vom Browser kommen, ändert daran nichts.

### Merken-Button als einfacher Link

Ersetze das offizielle Skript durch einen normalen Link auf die Merken-Funktion von Pinterest. Gib die Adresse der Seite und des Bildes als Parameter mit. Das Symbol speicherst du lokal. So entsteht erst eine Verbindung zu Pinterest, wenn jemand bewusst klickt.

Viele Teilen-Plugins bieten eine Einstellung für „einfache Links“ oder „ohne externe Skripte“. Prüfe danach mit dem Scanner, ob wirklich nichts mehr von Pinterest lädt.

### Pins und Boards per Klick

Zeige statt eines eingebetteten Boards ein lokal gespeichertes Vorschaubild mit Hinweis. Erst nach einem Klick lädt der Inhalt von Pinterest. Oder du verlinkst einfach auf das Board.

### Datenschutzerklärung ergänzen

Nenne Pinterest in der Datenschutzerklärung nach Art. 13 DSGVO. Beschreibe Zweck, Rechtsgrundlage, Cookies und Speicherdauer. Gib die mögliche Übermittlung in die USA an.
