---
titel: WordPress-Emojis und Gravatar abschalten – zwei versteckte Datenlecks
beschreibung: WordPress verbindet sich ab Werk mit fremden Servern, für Emojis und Profilbilder in Kommentaren. Wie du beides in wenigen Minuten abstellst.
kategorie: Einbettungen
datum: 2026-11-25
dienste: [wpemoji, gravatar]
bild_suche: wordpress code laptop
kurz: WordPress lädt in der Grundeinstellung ein Emoji-Skript mit Verweis auf s.w.org und Profilbilder von Gravatar. Beides kann die IP-Adresse deiner Besucher an Server in den USA übertragen. Schalte beides ab, die Website funktioniert danach genauso.
faq:
  - frage: Sehen meine Besucher ohne das Emoji-Skript keine Emojis mehr?
    antwort: Doch. Alle aktuellen Browser und Betriebssysteme stellen Emojis selbst dar. Das Skript ist ein Überbleibsel aus der Zeit, als das noch nicht selbstverständlich war.
  - frage: Ist Gravatar nicht anonym, weil nur ein Hash übertragen wird?
    antwort: Nein. Der Hash wird aus der E-Mail-Adresse gebildet und ist für jede Adresse gleich. Er lässt sich einer Person zuordnen. Außerdem erhält der Dienst bei jedem Abruf die IP-Adresse des Besuchers.
  - frage: Muss ich Kommentare ganz abschalten?
    antwort: Nein. Es reicht, die Avatare abzuschalten oder lokal zu speichern. Die Kommentarfunktion selbst bleibt erhalten.
  - frage: Betrifft das auch meinen Admin-Bereich?
    antwort: Im Admin-Bereich bist meist nur du selbst unterwegs. Für deine Besucher zählt die öffentliche Website. Die gezeigten Einstellungen wirken trotzdem auf beide Bereiche.
---

## Was ist das Problem?

WordPress ist ab Werk nicht ganz datensparsam. Zwei Funktionen bauen Verbindungen zu fremden Servern auf, ohne dass du sie bewusst eingerichtet hast.

**Emojis:** WordPress fügt jeder Seite ein kleines Skript hinzu. Es prüft, ob der Browser Emojis darstellen kann. Kann er es nicht, lädt das Skript Emoji-Grafiken vom Server `s.w.org`. Die Adresse steht im Quelltext jeder Seite. Bei aktuellen Browsern bleibt es oft beim Test. Trotzdem ist der Code unnötig und kann im Einzelfall eine Verbindung auslösen.

**Gravatar:** Hast du Kommentare aktiviert, zeigt WordPress neben jedem Kommentar ein Profilbild. Dieses Bild kommt von `gravatar.com`, einem Dienst von Automattic aus den USA. Dazu bildet WordPress aus der E-Mail-Adresse des Kommentierenden einen Hash und hängt ihn an die Bildadresse. Jeder, der die Seite öffnet, lädt diese Bilder. Gravatar erhält dabei die IP-Adresse des Besuchers.

Der Hash ist kein Schutz. Er entsteht immer gleich aus derselben E-Mail-Adresse. Wer eine Adresse kennt, kann den Hash selbst berechnen und so Kommentare einer Person über viele Websites hinweg zuordnen.

Bei beiden Funktionen gilt dasselbe wie bei Google Fonts. Die IP-Adresse ist ein personenbezogenes Datum. Weil sich beide Funktionen ohne Nachteil abschalten lassen, ist ein berechtigtes Interesse an der Übertragung kaum zu begründen.

## So prüfst du deine Website

1. Gib deine Adresse in den Online-Scanner ein.
2. Erscheint unter „CDN / externe Bibliotheken“ der Eintrag „WordPress-Emojis (s.w.org)“, ist das Emoji-Skript aktiv.
3. Für Gravatar prüfst du einen Blogartikel mit Kommentaren. Steht dort „Gravatar“ unter „Sonstige Dienste“, lädt WordPress die Profilbilder von außen.
4. Die Chrome-Erweiterung prüft genau die Seite, die du gerade offen hast. So findest du schnell die Unterseiten, auf denen Kommentare erscheinen.

## So behebst du es

### Emoji-Skript entfernen

Am einfachsten geht es mit einem Plugin wie „Disable Emojis“. Viele Performance-Plugins haben dafür ebenfalls eine Option. Wer lieber Code nutzt, ergänzt im Child-Theme in der Datei `functions.php`:

```php
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'admin_print_scripts', 'print_emoji_detection_script' );
```

Leere danach den Cache deines Caching-Plugins. Prüfe im Quelltext, ob `wp-emoji-release.min.js` und der Verweis auf `s.w.org` verschwunden sind.

### Gravatar abschalten

Gehe zu **Einstellungen › Diskussion**. Entferne unter „Avatare“ das Häkchen bei „Avatare anzeigen“ und speichere. Ab sofort lädt WordPress keine Bilder mehr von Gravatar.

Willst du Profilbilder behalten, gibt es Plugins, die Avatare lokal speichern und von deinem eigenen Server ausliefern. Prüfe danach mit dem Scanner, ob wirklich keine Anfrage mehr an `gravatar.com` geht.

### Themes und Plugins im Blick behalten

Manche Themes und Plugins laden Gravatar-Bilder selbst, etwa in Autorenboxen oder Teamseiten. Diese Stellen erfasst die Einstellung in WordPress nicht immer. Prüfe deshalb auch Autorenseiten und die Seite „Über uns“.

### Datenschutzerklärung anpassen

Hast du beides abgeschaltet, kannst du die Abschnitte zu Gravatar und WordPress-Emojis aus der Datenschutzerklärung streichen. Viele Generatoren fügen sie automatisch ein. Die Erklärung sollte nur beschreiben, was deine Website wirklich tut.
