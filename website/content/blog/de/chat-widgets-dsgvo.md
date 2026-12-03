---
titel: Chat-Widgets DSGVO-konform einbinden
beschreibung: Intercom, Tawk.to, Crisp, Tidio, Smartsupp oder Zendesk. Warum Chat-Widgets oft vor der Einwilligung laden und wie du sie erst nach einem Klick startest.
kategorie: Chat
datum: 2026-11-21
dienste: [intercom, tawk, crisp, tidio, smartsupp, zendesk]
bild_suche: customer support headset
bild: /img/blog/chat-widgets-dsgvo.jpg
bild_alt: Headset mit Mikrofon liegt neben einem Laptop
bild_credit: "Foto: Petr Macháček auf Unsplash"
bild_quelle: https://unsplash.com/photos/black-and-brown-headset-near-laptop-computer-BeVGrXEktIk
bild_original: https://images.unsplash.com/photo-1553775282-20af80779df7
kurz: Chat-Widgets laden auf jeder Seite Skripte vom Anbieter und speichern Daten im Browser. Das passiert, bevor jemand chatten will. Zeige zuerst einen eigenen Chat-Button und lade das Widget erst nach dem Klick.
faq:
  - frage: Ist ein Chat nicht technisch notwendig?
    antwort: Der Chat selbst kann es sein, sobald jemand ihn aktiv nutzen will. Das Laden auf jeder Seite für alle Besucher ist es nicht. Deshalb ist der Klick auf einen eigenen Chat-Button der richtige Startpunkt.
  - frage: Brauche ich einen Auftragsverarbeitungsvertrag?
    antwort: Ja. Der Anbieter speichert die Chatverläufe in deinem Auftrag. Dafür brauchst du einen Vertrag nach Art. 28 DSGVO. Die meisten Anbieter stellen ihn im Kundenkonto bereit.
  - frage: Welcher Anbieter ist am datenschutzfreundlichsten?
    antwort: Ein Anbieter mit Sitz und Servern in der EU erspart dir die Drittlandfrage. Bei Anbietern aus den USA prüfst du unter dataprivacyframework.gov, ob sie unter dem EU-US Data Privacy Framework zertifiziert sind. Die Einwilligung für das Laden brauchst du in beiden Fällen.
  - frage: Was ist mit KI-Chatbots?
    antwort: Dafür gelten dieselben Grundsätze. Prüfe zusätzlich, ob der Anbieter Chatverläufe für eigene Zwecke nutzt, etwa zum Training. Das gehört in den Vertrag und in die Datenschutzerklärung.
---

## Was ist das Problem?

Ein Chat-Widget soll Besuchern schnell helfen. Die meisten Widgets laden ihr Skript aber auf jeder Seite, sobald sie aufgerufen wird. Dabei gehen IP-Adresse, Browserdaten und die besuchte Seite an den Anbieter. Viele Widgets speichern außerdem eine Kennung im Browser, um Besucher wiederzuerkennen und frühere Chats anzuzeigen.

Manche Anbieter gehen weiter. Sie zeigen dir live, wer gerade auf welcher Seite ist, oder zeichnen den Besuch auf. Solche Funktionen sind Tracking und gehen über einen Chat hinaus.

Das Speichern und Auslesen von Informationen im Browser braucht nach § 25 TDDDG eine Einwilligung. Eine Ausnahme gibt es nur für Funktionen, die unbedingt erforderlich sind, damit ein ausdrücklich gewünschter Dienst funktioniert. Wer noch gar nicht chatten will, hat den Chat nicht gewünscht. Für die Übermittlung an den Anbieter brauchst du eine Rechtsgrundlage nach Art. 6 DSGVO.

Hinzu kommt, wo der Anbieter sitzt. Einige Anbieter haben ihren Sitz in den USA, andere in der EU, etwa Crisp in Frankreich oder Smartsupp in Tschechien. Für Übermittlungen in die USA gelten die Regeln der Art. 44 ff. DSGVO. Prüfe die aktuellen Angaben deines Anbieters zu Firmensitz und Serverstandort, denn beides kann sich ändern.

## So prüfst du deine Website

1. Gib deine Adresse in den Online-Scanner ein.
2. Erscheint unter „Chat / Support-Widgets“ ein Anbieter, lädt das Widget vor der Einwilligung.
3. Achte unter den Cookies auf Namen wie `intercom-…`, `twk_…` oder `crisp-client…`. Sie zeigen, dass das Widget bereits Daten im Browser speichert.
4. Mit der Chrome-Erweiterung prüfst du die Seite direkt im Browser. Lehne im Banner alles ab und prüfe erneut. Steht der Chat-Anbieter noch da, lädt das Widget trotz Ablehnung.

## So behebst du es

### Eigener Chat-Button

Zeige statt des Widgets einen eigenen Button, etwa „Chat starten“. Er ist reines HTML und CSS auf deinem Server. Erst beim Klick lädt das Skript des Anbieters. Setze daneben einen kurzen Hinweis: „Beim Start des Chats werden Daten an [Anbieter] übertragen.“

```html
<button id="chat-start">Chat starten</button>
<script>
  document.getElementById('chat-start').addEventListener('click', () => {
    const s = document.createElement('script');
    s.src = 'URL-DES-CHAT-SKRIPTS';
    s.async = true;
    document.head.appendChild(s);
  }, { once: true });
</script>
```

Ersetze die Adresse durch das Skript deines Anbieters. Viele Anbieter haben eine Einstellung, die das Widget nach dem Laden direkt öffnet.

### Über das Consent-Tool

Alternativ lädst du das Widget über dein Consent-Tool. Viele Tools haben Vorlagen für gängige Chats. Dann erscheint der Chat nur bei Besuchern, die zugestimmt haben. Wer ablehnt, sollte einen anderen Kontaktweg sehen, etwa E-Mail oder Telefon.

### Funktionen abschalten

Schalte Funktionen ab, die du nicht brauchst. Dazu gehören Live-Besucherlisten, Sitzungsaufzeichnungen und automatische Pop-ups. Auch Formulare vor dem Chat sollten nur fragen, was du wirklich brauchst. Oft reicht eine E-Mail-Adresse für die Antwort, und auch die nur dann, wenn niemand sofort antworten kann.

### Verträge und Datenschutzerklärung

Schließe den Auftragsverarbeitungsvertrag nach Art. 28 DSGVO ab. Lege fest, wie lange Chatverläufe gespeichert werden, und lösche sie regelmäßig. Bitte Besucher im Chat, keine sensiblen Daten zu schicken. Nenne den Anbieter in der Datenschutzerklärung nach Art. 13 DSGVO.
