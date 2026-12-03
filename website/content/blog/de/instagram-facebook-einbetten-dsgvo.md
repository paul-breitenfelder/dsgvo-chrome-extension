---
titel: Instagram, Facebook und X DSGVO-konform einbetten
beschreibung: Eingebettete Posts, Feeds und Like-Buttons laden Daten von Meta und X. Warum du dafür mitverantwortlich bist und welche Alternativen es gibt.
kategorie: Social Media
datum: 2026-11-24
dienste: [instagram, fbplugin, xtwitter]
bild_suche: social media icons phone
bild: /img/blog/instagram-facebook-einbetten-dsgvo.jpg
bild_alt: Hand hält Smartphone mit leerem Bildschirm neben einem Laptop
bild_credit: "Foto: Jakub Żerdzicki auf Unsplash"
bild_quelle: https://unsplash.com/photos/a-person-holding-a-cell-phone-next-to-a-laptop-k2yRxAZztKI
bild_original: https://images.unsplash.com/photo-1724045087544-99cae2cbc9c2
kurz: Eingebettete Instagram-Posts, Facebook-Plugins und X-Posts übertragen schon beim Seitenaufruf Daten an die Plattformen. Lade sie erst nach einem Klick oder ersetze sie durch Links und eigene Bilder.
faq:
  - frage: Darf ich einen Screenshot eines fremden Posts zeigen?
    antwort: Datenschutzrechtlich ist ein lokal gespeichertes Bild unproblematisch. Fremde Fotos und Texte sind aber urheberrechtlich geschützt. Nutze Screenshots nur von eigenen Beiträgen oder mit Erlaubnis.
  - frage: Ist ein Instagram-Feed-Plugin erlaubt?
    antwort: Es kommt darauf an, woher die Bilder kommen. Lädt das Plugin Bilder und Skripte direkt von Instagram, braucht es eine Einwilligung. Speichert es die Bilder deines eigenen Kontos auf deinem Server, fließen beim Seitenaufruf keine Daten an Meta.
  - frage: Sind Social-Media-Symbole mit Link erlaubt?
    antwort: Ja. Ein einfacher Link mit lokal gespeichertem Symbol überträgt erst Daten, wenn jemand klickt und die Plattform selbst öffnet.
  - frage: Wohin gehen die Daten?
    antwort: Meta und X verarbeiten Daten auch in den USA. Ob ein Anbieter aktuell unter dem EU-US Data Privacy Framework zertifiziert ist, prüfst du unter dataprivacyframework.gov. Die Einwilligung für das Laden auf deiner Seite ersetzt das nicht.
---

## Was ist das Problem?

Ein eingebetteter Instagram-Post sieht harmlos aus. Technisch lädt dein Browser aber ein Skript von `instagram.com` und Bilder von `cdninstagram.com`. Beim Facebook-Like-Button oder der Page-Box kommen Dateien von `facebook.com`. Ein eingebetteter X-Post lädt Skripte von `platform.twitter.com`.

Jedes Mal erhält die Plattform die IP-Adresse, Browserdaten und die Seite, auf der der Inhalt steht. Ist der Besucher eingeloggt, kann die Plattform den Besuch seinem Konto zuordnen. Oft werden dabei auch Cookies gelesen oder gesetzt. Das alles passiert, bevor jemand den Inhalt anklickt.

Das Lesen und Speichern von Informationen im Browser braucht nach § 25 TDDDG eine Einwilligung. Die Übermittlung an die Plattform braucht eine Rechtsgrundlage nach Art. 6 DSGVO.

Wichtig ist die Frage der Verantwortung. Der EuGH hat im Fall Fashion ID entschieden, dass ein Websitebetreiber mit Facebook gemeinsam verantwortlich ist, wenn er den Like-Button einbindet (Urteil vom 29. Juli 2019, C-40/17). Das gilt für das Erheben und Übermitteln der Daten auf deiner Seite. Für eingebettete Inhalte anderer Plattformen liegt dieselbe Bewertung nahe. Du musst also nach Art. 26 DSGVO klären, wer welche Pflichten übernimmt, und das in der Datenschutzerklärung offenlegen.

## So prüfst du deine Website

1. Gib die Adresse der Seite mit dem eingebetteten Inhalt in den Online-Scanner ein.
2. Erscheint unter „Social Media“ ein Eintrag wie „Instagram-Einbettung“, „Facebook Social Plugins“ oder „X / Twitter“, lädt der Inhalt vor der Einwilligung.
3. Prüfe auch die Fußzeile. Page-Boxen und Feeds stehen dort oft auf jeder Seite.
4. Prüfe Blogbeiträge einzeln. Eingebettete Posts stecken häufig in älteren Artikeln.
5. Mit der Chrome-Erweiterung prüfst du jede Unterseite direkt im Browser. Lehne im Banner alles ab und prüfe erneut. So siehst du, ob der Inhalt die Ablehnung respektiert.

## So behebst du es

### Zwei-Klick-Lösung

Zeige an Stelle des Posts einen Platzhalter mit kurzem Hinweis. Zum Beispiel: „Beim Laden werden Daten an Instagram (Meta) übertragen.“ Erst nach einem Klick lädt der echte Inhalt. Viele Consent-Tools bieten dafür einen Content Blocker. Für WordPress gibt es Plugins, die eingebettete Inhalte automatisch so absichern.

### Links statt Plugins

Like-Buttons, Share-Buttons und Follow-Boxen ersetzt du durch einfache Links. Speichere die Symbole auf deinem eigenen Server. Für Besucher sieht das fast gleich aus, aber es fließen erst Daten, wenn jemand klickt. Viele Teilen-Plugins haben eine Einstellung für einfache Links ohne externe Skripte. Prüfe nach dem Umstellen mit dem Scanner, ob wirklich nichts mehr von den Plattformen lädt.

### Eigene Bilder statt Feed

Willst du deine eigenen Instagram-Bilder zeigen, lade sie auf deinen Server und verlinke auf dein Profil. Manche Feed-Plugins speichern die Bilder automatisch lokal. Prüfe danach mit dem Scanner, ob wirklich nichts mehr von Instagram lädt.

### Datenschutzerklärung ergänzen

Nenne jede Plattform, deren Inhalte du nach Einwilligung lädst. Beschreibe Zweck, Rechtsgrundlage, die gemeinsame Verantwortlichkeit nach Art. 26 DSGVO und die mögliche Übermittlung in die USA. Verlinke die Vereinbarungen, die die Plattformen dafür bereitstellen.
