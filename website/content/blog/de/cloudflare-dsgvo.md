---
titel: Cloudflare und DSGVO – Proxy, Web Analytics und cdnjs richtig einordnen
beschreibung: Cloudflare steckt in vielen Websites, oft an mehreren Stellen. Wann ein Vertrag reicht, wann du Besucher informieren musst und was du abschalten solltest.
kategorie: Sicherheit
datum: 2026-11-27
dienste: [cfinsights, cdnjs]
bild_suche: data center servers
kurz: Cloudflare kann deine Website als Proxy schützen, Besuche zählen oder Bibliotheken über cdnjs ausliefern. Jede Nutzung ist anders zu bewerten. Für den Proxy brauchst du einen Auftragsverarbeitungsvertrag, Bibliotheken von cdnjs solltest du selbst hosten.
faq:
  - frage: Brauche ich für Cloudflare einen Cookie-Banner?
    antwort: Nicht automatisch. Sicherheits-Cookies wie __cf_bm, die Cloudflare zum Schutz vor Bots setzt, gelten in der Regel als unbedingt erforderlich. Für zusätzliche Dienste, die Besucher auswerten, kann es anders aussehen.
  - frage: Ist Cloudflare Web Analytics ohne Einwilligung erlaubt?
    antwort: Cloudflare gibt an, für Web Analytics keine Cookies zu setzen. Dann greift § 25 TDDDG nicht. Die Übertragung der IP-Adresse an Cloudflare braucht trotzdem eine Rechtsgrundlage und gehört in die Datenschutzerklärung.
  - frage: Ist das cdnjs-Problem dasselbe wie bei Google Fonts?
    antwort: Im Kern ja. Die IP-Adresse geht an einen Dritten, obwohl du die Datei auch selbst ausliefern könntest. Details stehen im Artikel zu CDN-Bibliotheken.
  - frage: Darf ich Daten an Cloudflare in die USA übermitteln?
    antwort: Für Übermittlungen an zertifizierte US-Unternehmen gibt es seit Juli 2023 den Angemessenheitsbeschluss zum EU-US Data Privacy Framework. Prüfe in der Liste des Frameworks, ob der Anbieter aktuell zertifiziert ist.
---

## Was ist das Problem?

Cloudflare ist ein US-Unternehmen mit einem der größten Netzwerke im Internet. Auf Websites taucht es in drei ganz unterschiedlichen Rollen auf. Für den Datenschutz ist wichtig, welche davon du nutzt.

**1. Als Proxy und Schutzschild.** Du stellst deine Domain auf Cloudflare um. Dann läuft jede Anfrage an deine Website über Cloudflare. Der Dienst filtert Angriffe, cached Inhalte und liefert sie schneller aus. Cloudflare sieht dabei den gesamten Datenverkehr, auch IP-Adressen und Formulardaten.

**2. Als Web Analytics.** Cloudflare bietet eine eigene Besucherstatistik. Dafür lädt die Seite ein Skript von `static.cloudflareinsights.com`. Bei Domains, die über Cloudflare laufen, lässt sich das Skript sogar automatisch einfügen. Viele Betreiber wissen deshalb gar nicht, dass es aktiv ist.

Ein cookieloses Statistik-Tool braucht nach § 25 TDDDG keine Einwilligung. Die Übertragung der IP-Adresse an Cloudflare bleibt trotzdem eine Verarbeitung personenbezogener Daten. Dafür brauchst du eine Rechtsgrundlage nach Art. 6 DSGVO und einen Eintrag in der Datenschutzerklärung.

**3. Als cdnjs.** Unter `cdnjs.cloudflare.com` stellt Cloudflare frei zugängliche Bibliotheken wie jQuery oder Font Awesome bereit. Bindest du sie von dort ein, lädt jeder Besucher die Datei direkt bei Cloudflare.

## So prüfst du deine Website

1. Gib deine Adresse in den Online-Scanner ein.
2. Erscheint unter „Analyse / Tracking“ der Eintrag „Cloudflare Web Analytics“, lädt das Statistik-Skript.
3. Erscheint unter „CDN / externe Bibliotheken“ der Eintrag „cdnjs (Cloudflare)“, kommen Bibliotheken von Cloudflare.
4. Den Proxy erkennt der Scanner nicht als eigenen Dienst, weil er unter deiner eigenen Domain läuft. Ob du ihn nutzt, siehst du in deinem Cloudflare-Konto oder bei deinem Domain-Anbieter.
5. Mit der Chrome-Erweiterung prüfst du einzelne Unterseiten. So findest du Seiten, die Bibliotheken nur dort nachladen.

## So behebst du es

### Proxy: Vertrag abschließen und informieren

Beim Proxy verarbeitet Cloudflare Daten in deinem Auftrag. Dafür brauchst du einen Auftragsverarbeitungsvertrag nach Art. 28 DSGVO. Cloudflare stellt dafür ein Data Processing Addendum bereit. Prüfe in deinem Konto, ob es für deinen Tarif gilt, und lege eine Kopie zu deinen Unterlagen.

Die Rechtsgrundlage ist meist dein berechtigtes Interesse an einer sicheren und schnellen Website. Nenne Cloudflare in deiner Datenschutzerklärung. Beschreibe, dass alle Anfragen über Cloudflare laufen und warum.

### Web Analytics: bewusst entscheiden

Prüfe in deinem Cloudflare-Konto, ob Web Analytics aktiv ist. Brauchst du die Zahlen nicht, schalte es ab. Willst du es behalten, ergänze die Datenschutzerklärung. Alternativ kannst du ein cookieloses Tool mit Servern in der EU nutzen. Einen Überblick gibt der Artikel zu [cookieloser Webanalyse](/de/blog/cookielose-webanalyse).

### cdnjs: Bibliotheken selbst hosten

Lade die Dateien herunter und lege sie auf deinen eigenen Server. Ersetze dann jede Adresse mit `cdnjs.cloudflare.com` durch den lokalen Pfad. Wie das geht, beschreibt der Artikel zu [CDN-Bibliotheken](/de/blog/cdn-bibliotheken-dsgvo).

Läuft deine Website ohnehin über den Cloudflare-Proxy, liefert Cloudflare die lokalen Dateien trotzdem schnell aus. Für Besucher entsteht kein Nachteil.

Prüfe danach mit dem Scanner, ob nur noch die Dienste auftauchen, die du bewusst nutzt.
