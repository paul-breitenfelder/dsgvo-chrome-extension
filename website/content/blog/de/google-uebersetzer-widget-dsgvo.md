---
titel: Google Übersetzer-Widget auf der Website – DSGVO-Risiko und Alternativen
beschreibung: Das Übersetzer-Widget von Google lädt Code von Google-Servern und sendet Seiteninhalte zur Übersetzung. Warum das eine Einwilligung braucht und was besser ist.
kategorie: Einbettungen
datum: 2026-11-26
dienste: [gtranslate]
bild_suche: language dictionary books
kurz: Das Google Übersetzer-Widget lädt Skripte von translate.google.com und überträgt dabei die IP-Adresse jedes Besuchers an Google. Ohne Einwilligung ist das riskant. Echte Übersetzungen auf deinem Server oder die Übersetzungsfunktion des Browsers sind die sauberere Lösung.
faq:
  - frage: Lädt das Widget auch, wenn niemand übersetzt?
    antwort: In der üblichen Einbindung ja. Das Skript lädt beim Seitenaufruf, damit die Sprachauswahl erscheint. Die Verbindung zu Google entsteht also schon vor dem ersten Klick.
  - frage: Ist ein Plugin wie GTranslate automatisch datenschutzkonform?
    antwort: Das hängt von der Einstellung ab. Manche Plugins binden im kostenlosen Modus Googles Dienst im Browser ein. Andere liefern fertige Übersetzungen von deinem eigenen Server. Prüfe mit dem Scanner, welche Verbindungen tatsächlich entstehen.
  - frage: Brauche ich überhaupt ein Übersetzer-Widget?
    antwort: Oft nicht. Chrome, Edge, Safari und Firefox bieten eine eigene Übersetzung an. Der Besucher entscheidet dann selbst, ob er sie nutzt.
---

## Was ist das Problem?

Das Google Übersetzer-Widget ist schnell eingebaut. Ein paar Zeilen Code, und oben auf der Seite erscheint eine Sprachauswahl. Dahinter steckt ein Skript, das direkt von Google geladen wird.

Der Browser jedes Besuchers verbindet sich dabei mit `translate.google.com` und `translate.googleapis.com`. Google erhält die IP-Adresse, Browserdaten und die Adresse der Seite. Das passiert beim Seitenaufruf, nicht erst bei der Übersetzung.

Wählt der Besucher eine Sprache, gehen zusätzlich die Inhalte der Seite an Google. Das Widget kann außerdem ein Cookie setzen, um die gewählte Sprache zu speichern.

Daraus ergeben sich zwei Hürden. Für das Speichern von Informationen im Browser verlangt § 25 TDDDG eine Einwilligung, wenn es nicht unbedingt erforderlich ist. Für die Übertragung der IP-Adresse an Google brauchst du eine Rechtsgrundlage nach Art. 6 DSGVO. Ein berechtigtes Interesse ist schwer zu begründen, wenn es Lösungen ohne Datenübermittlung gibt.

Google ist ein US-Unternehmen. Für die Übermittlung in die USA kann sich der Anbieter auf das EU-US Data Privacy Framework stützen, sofern er zertifiziert ist. Das ersetzt aber nicht die Rechtsgrundlage für das Einbinden selbst.

## So prüfst du deine Website

1. Gib deine Adresse in den Online-Scanner ein.
2. Erscheint unter „Sonstige Dienste“ das „Google Übersetzer-Widget“, lädt das Skript ohne Einwilligung.
3. Achte in der Cookie-Liste auf ein Cookie namens `googtrans`. Es zeigt, dass das Widget bereits etwas im Browser speichert.
4. Mit der Chrome-Erweiterung prüfst du die Seite im Browser. Lehne im Cookie-Banner alles ab und prüfe erneut. Steht das Widget noch in der Liste, wird es nicht blockiert.

## So behebst du es

### Die beste Lösung: echte Übersetzungen

Wenn mehrsprachige Inhalte wichtig sind, lege eigene Sprachversionen an. Die Texte liegen dann auf deinem Server und werden wie jede andere Seite ausgeliefert. In WordPress gelingt das mit Plugins wie Polylang oder WPML. Andere Systeme haben Mehrsprachigkeit oft eingebaut.

Für die Übersetzung selbst kannst du einen Übersetzungsdienst im Hintergrund nutzen. Wichtig ist nur, dass das Ergebnis auf deinem Server gespeichert wird. Der Besucher verbindet sich dann nicht mit dem Dienst.

Eigene Sprachversionen haben noch einen Vorteil. Suchmaschinen können sie indexieren. Eine Übersetzung, die erst im Browser entsteht, sehen sie in der Regel nicht.

### Die einfache Lösung: Widget entfernen

Brauchst du keine eigenen Sprachversionen, entferne das Widget ganz. Alle großen Browser bieten selbst eine Übersetzung an. Ein kurzer Hinweis auf der Seite reicht, etwa „Nutze die Übersetzungsfunktion deines Browsers“.

### Wenn das Widget bleiben soll

Willst du das Widget behalten, lade es erst nach Einwilligung. Richte dafür in deinem Consent-Tool einen eigenen Eintrag ein. Bis zur Zustimmung zeigst du statt der Sprachauswahl einen Button mit kurzem Hinweis. Erst ein Klick lädt das Skript von Google.

Nenne das Widget außerdem in deiner Datenschutzerklärung. Beschreibe, welche Daten an Google gehen und auf welcher Rechtsgrundlage. Prüfe danach mit dem Scanner, ob vor der Einwilligung keine Verbindung zu Google mehr entsteht.
