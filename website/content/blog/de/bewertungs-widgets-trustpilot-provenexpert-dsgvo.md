---
titel: Trustpilot, ProvenExpert und Co. – Bewertungs-Widgets DSGVO-konform einbinden
beschreibung: Bewertungssiegel laden Daten vom Server des Anbieters, sobald die Seite öffnet. Warum das eine Einwilligung braucht und wie du Bewertungen trotzdem zeigst.
kategorie: Einbettungen
datum: 2026-11-24
dienste: [trustpilot, provenexpert]
bild_suche: five star rating
kurz: Bewertungs-Widgets von Trustpilot oder ProvenExpert laden Skripte und Grafiken vom Server des Anbieters. Dabei geht die IP-Adresse jedes Besuchers an den Dienst. Lade das Widget erst nach Einwilligung oder zeige deine Bewertungen als einfachen Link.
faq:
  - frage: ProvenExpert sitzt in Deutschland. Ist das nicht unproblematisch?
    antwort: Der Sitz in der EU erspart dir Fragen zur Datenübermittlung in Drittländer. Die IP-Adresse geht aber trotzdem an einen Dritten. Dafür brauchst du eine Rechtsgrundlage, und für Skripte, die etwas im Browser speichern, eine Einwilligung.
  - frage: Darf ich meine Sterne-Bewertung einfach als Text auf die Seite schreiben?
    antwort: Ja. Ein Text oder ein selbst gehostetes Bild mit Link zum Bewertungsprofil überträgt beim Seitenaufruf nichts an Dritte. Halte die Angaben aber aktuell, damit sie nicht irreführend werden.
  - frage: Muss ich das Widget in der Datenschutzerklärung nennen?
    antwort: Ja. Nenne Anbieter, Zweck, Rechtsgrundlage und welche Daten übertragen werden. Das gilt auch, wenn das Widget erst nach Einwilligung lädt.
  - frage: Was muss ich bei Kundenbewertungen sonst noch beachten?
    antwort: Zeigst du Bewertungen von Verbrauchern, musst du nach § 5b Abs. 3 UWG angeben, ob und wie du sicherstellst, dass sie von echten Kunden stammen. Das ist Wettbewerbsrecht und gilt unabhängig vom Datenschutz.
---

## Was ist das Problem?

Bewertungen schaffen Vertrauen. Deshalb binden viele Websites ein Siegel oder eine Sterne-Leiste von Trustpilot oder ProvenExpert ein. Technisch ist das meist ein kleines Skript oder ein Bild, das direkt vom Server des Anbieters kommt.

Sobald die Seite lädt, fragt der Browser des Besuchers bei `widget.trustpilot.com` oder `provenexpert.com` an. Dabei erhält der Anbieter die IP-Adresse, Browserdaten und die Adresse der aufrufenden Seite. Das passiert, bevor der Besucher irgendetwas angeklickt hat.

Die IP-Adresse ist ein personenbezogenes Datum. Für die Übertragung brauchst du eine Rechtsgrundlage. Speichert das Widget zusätzlich Informationen im Browser, etwa Cookies oder Einträge im Local Storage, verlangt § 25 TDDDG eine Einwilligung. Ein berechtigtes Interesse ist schwer zu begründen, weil du Bewertungen auch ohne Verbindung zum Anbieter zeigen kannst.

Dazu kommt die Verantwortung. Der EuGH hat im Fall Fashion ID (Urteil vom 29. Juli 2019, C-40/17) entschieden, dass ein Websitebetreiber für das Einbinden fremder Inhalte mitverantwortlich ist. Es ging um den Like-Button von Facebook. Die Überlegung lässt sich auf andere eingebettete Widgets übertragen.

## So prüfst du deine Website

1. Gib deine Adresse oben in den Online-Scanner ein.
2. Erscheint unter „Sonstige Dienste“ das „Trustpilot-Widget“ oder das „ProvenExpert-Siegel“, lädt das Widget ohne Einwilligung.
3. Prüfe auch Unterseiten. Siegel stecken oft im Footer, auf Landingpages oder auf der Seite mit Referenzen.
4. Mit der Chrome-Erweiterung prüfst du die Seite direkt im Browser. Lehne im Cookie-Banner alles ab und prüfe erneut. Steht der Dienst noch in der Liste, lädt das Widget trotz Ablehnung.

## So behebst du es

Du hast drei Möglichkeiten. Welche passt, hängt davon ab, wie wichtig dir die Live-Anzeige ist.

### 1. Statischer Link statt Widget

Die einfachste Lösung: Schreib deine Bewertung als Text auf die Seite und verlinke dein Profil. Zum Beispiel „4,8 von 5 Sternen bei Trustpilot“ mit Link. Ein Logo oder Sterne-Bild legst du auf deinen eigenen Server. Beim Seitenaufruf geht dann nichts an den Anbieter. Erst wer auf den Link klickt, besucht dessen Website.

Achte darauf, die Zahlen regelmäßig zu aktualisieren. Prüfe außerdem in den Nutzungsbedingungen des Anbieters, wie du Logo und Bewertung verwenden darfst.

### 2. Widget erst nach Einwilligung laden

Willst du die Live-Anzeige behalten, lade das Skript erst nach Zustimmung. Die meisten Consent-Tools wie Borlabs Cookie, Usercentrics oder Cookiebot blockieren Skripte, bis der Besucher zustimmt. Lege dafür einen eigenen Eintrag für den Bewertungsdienst an. Bis zur Zustimmung zeigst du einen Platzhalter mit kurzem Hinweis und Button.

### 3. Bewertungen selbst hosten

Manche Shopsysteme und Plugins speichern Bewertungen in deiner eigenen Datenbank. Dann lieferst du sie selbst aus und brauchst keinen externen Dienst auf der Seite. Prüfe aber, ob das Plugin nicht doch im Hintergrund Daten nachlädt.

### Datenschutzerklärung ergänzen

Egal welchen Weg du wählst: Nenne den Bewertungsdienst in deiner Datenschutzerklärung. Beschreibe, wann er lädt, welche Daten übertragen werden und auf welcher Rechtsgrundlage. Prüfe danach mit dem Scanner, ob vor der Einwilligung wirklich keine Anfrage mehr an den Anbieter geht.
