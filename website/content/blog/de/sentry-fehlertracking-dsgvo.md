---
titel: Sentry, New Relic und Co. – Fehlertracking DSGVO-konform einsetzen
beschreibung: Monitoring-Tools melden Fehler aus dem Browser deiner Besucher. Welche Daten dabei anfallen und wie du die Tools datensparsam einstellst.
kategorie: Analyse
datum: 2026-11-29
dienste: [sentry, newrelic]
bild_suche: computer error screen
kurz: Fehlertracking-Tools wie Sentry oder New Relic senden Daten aus dem Browser deiner Besucher an ihre Server. Reine Fehlermeldungen lassen sich oft mit berechtigtem Interesse begründen. Funktionen wie Session Replay oder Nutzerprofile brauchen dagegen meist eine Einwilligung.
faq:
  - frage: Ist Fehlertracking nicht technisch notwendig?
    antwort: Eine stabile Website liegt im Interesse aller. Darauf lässt sich das Sammeln reiner Fehlermeldungen oft stützen. Je mehr ein Tool über Besucher erfasst, desto schwerer wird diese Abwägung.
  - frage: Was ist Session Replay?
    antwort: Eine Aufzeichnung dessen, was der Besucher auf der Seite tut, etwa Klicks, Scrollen und Eingaben. Datenschutzrechtlich ist das ähnlich heikel wie Heatmap-Tools und sollte nur mit Einwilligung laufen.
  - frage: Gibt es Sentry mit Servern in der EU?
    antwort: Ja. Sentry bietet eine Datenregion in der EU an. Du wählst sie beim Anlegen der Organisation. Die Adresse ingest.de.sentry.io zeigt, dass die EU-Region genutzt wird.
  - frage: Kann ich Sentry selbst hosten?
    antwort: Ja. Sentry gibt es auch zum Selbstbetrieb auf dem eigenen Server. Dann gehen keine Daten an den Anbieter. Der Aufwand für Betrieb und Updates ist aber deutlich höher.
---

## Was ist das Problem?

Fehlertracking-Tools sammeln Fehler, die im Browser deiner Besucher auftreten. Stürzt ein Skript ab, schickt das Tool eine Meldung an seinen Server. Du siehst dann im Dashboard, was schiefgelaufen ist und auf welchem Gerät.

Das ist nützlich. Aber jede Meldung enthält Daten des Besuchers: IP-Adresse, Browser, Betriebssystem und die aufgerufene Seite. Je nach Einstellung kommen mehr Informationen dazu, etwa Klickpfade oder Formulareingaben.

Sentry und New Relic sind US-Unternehmen. Beide bieten Funktionen, die weit über Fehlermeldungen hinausgehen. New Relic misst mit dem Browser-Agenten Ladezeiten und Sitzungen. Beide Tools bieten Session Replay an. Damit lassen sich Besuche fast wie ein Video nachverfolgen.

Dazu kommt ein unterschätztes Risiko. Fehlermeldungen enthalten oft die aufgerufene Adresse mit allen Parametern. Stehen dort E-Mail-Adressen, Bestellnummern oder Tokens, landen sie ungefiltert im Dashboard des Anbieters.

Für reine Fehlermeldungen lässt sich oft ein berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO anführen. Speichert das Tool aber Informationen im Browser, die nicht unbedingt erforderlich sind, verlangt § 25 TDDDG eine Einwilligung. Und je mehr ein Tool über Besucher erfasst, desto eher überwiegt deren Interesse.

## So prüfst du deine Website

1. Gib deine Adresse in den Online-Scanner ein.
2. Erscheint unter „Monitoring / Fehleranalyse“ Sentry oder New Relic, lädt das Tool beim Seitenaufruf.
3. Der Scanner bewertet Sentry anders als New Relic. Sentry lässt sich so einstellen, dass es ohne Einwilligung auskommt. Der Browser-Agent von New Relic erfasst in der Regel mehr und gilt als einwilligungspflichtig.
4. Mit der Chrome-Erweiterung siehst du auch Cookies und Einträge im Local Storage. Lehne im Cookie-Banner alles ab und prüfe erneut, ob das Tool trotzdem lädt.

## So behebst du es

### Nur Fehler erfassen

Prüfe, welche Funktionen aktiv sind. Für das Ziel, Fehler zu finden, reichen meist die Fehlermeldungen selbst. Schalte alles andere ab oder lade es erst nach Einwilligung.

- **Session Replay:** Nur mit Einwilligung nutzen oder abschalten.
- **Performance-Messung:** Prüfe, ob du sie wirklich brauchst. Oft reicht eine kleine Stichprobe.
- **Nutzerdaten:** Hänge keine E-Mail-Adressen oder Namen an Fehlermeldungen an.

### Sentry datensparsam einstellen

Im Browser-SDK von Sentry steuert die Option `sendDefaultPii`, ob personenbezogene Daten wie IP-Adressen mitgeschickt werden. Lass sie auf `false`. In den Projekteinstellungen kannst du zusätzlich verhindern, dass Sentry IP-Adressen speichert. Nutze außerdem die serverseitige Bereinigung sensibler Daten.

Mit der Option `tunnel` leitest du Fehlermeldungen über deinen eigenen Server weiter. Der Browser verbindet sich dann nicht direkt mit Sentry.

### Datenregion und Vertrag

Wähle, wenn möglich, eine Datenregion in der EU. Sentry und New Relic bieten das an. Schließe mit dem Anbieter einen Auftragsverarbeitungsvertrag nach Art. 28 DSGVO.

### Datenschutzerklärung ergänzen

Nenne das Tool in deiner Datenschutzerklärung. Beschreibe Zweck, Rechtsgrundlage und welche Daten übertragen werden. Prüfe danach mit dem Scanner, ob das Tool nur noch so lädt, wie du es beschrieben hast.
