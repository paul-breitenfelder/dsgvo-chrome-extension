---
titel: HubSpot DSGVO-konform auf der Website einsetzen
beschreibung: HubSpot verbindet Tracking, Formulare und Chat. Welche Teile eine Einwilligung brauchen, was in den Auftragsverarbeitungsvertrag gehört und wie du den Tracking-Code richtig einstellst.
kategorie: Marketing
datum: 2026-11-26
dienste: [hubspot]
bild_suche: crm sales meeting
bild: /img/blog/hubspot-dsgvo.jpg
bild_alt: Hand notiert Aufgaben in einem Notizbuch, daneben ein Laptop
bild_credit: "Foto: Jakub Żerdzicki auf Unsplash"
bild_quelle: https://unsplash.com/photos/hand-writing-notes-in-a-notebook-at-a-desk-1rm4_SojyNM
bild_original: https://images.unsplash.com/photo-1765867967050-30db3e7a3be8
kurz: Der HubSpot-Tracking-Code setzt Cookies und verknüpft Besuche mit Kontakten im CRM. Das braucht eine Einwilligung. Formulare und CRM laufen über einen Auftragsverarbeitungsvertrag. Stell den Tracking-Code so ein, dass er erst nach Zustimmung trackt.
faq:
  - frage: Brauche ich für HubSpot-Formulare eine Einwilligung?
    antwort: Für das Absenden einer Anfrage nicht unbedingt. Dafür kann die Bearbeitung der Anfrage die Rechtsgrundlage sein. Das Formular-Skript lädt aber von HubSpot-Servern und kann Tracking mitbringen. Prüfe, was vor dem Absenden passiert.
  - frage: Hilft das Rechenzentrum in der EU?
    antwort: HubSpot bietet Datenhaltung in der EU an. Das verkleinert das Thema Drittlandübermittlung, ersetzt aber weder die Einwilligung für Cookies noch den Auftragsverarbeitungsvertrag.
  - frage: Ist HubSpot unter dem Data Privacy Framework zertifiziert?
    antwort: Prüfe den aktuellen Stand unter dataprivacyframework.gov. Eine Zertifizierung regelt nur die Übermittlung in die USA, nicht die Einwilligung nach § 25 TDDDG.
  - frage: Reicht das Cookie-Banner von HubSpot?
    antwort: Es kann reichen, wenn es echte Wahlfreiheit bietet und auch alle anderen Dienste deiner Seite steuert. Nutzt du daneben andere Tools, ist ein zentrales Consent-Tool meist übersichtlicher.
---

## Was ist das Problem?

HubSpot ist mehr als ein Werkzeug. Auf deiner Website laufen oft mehrere Teile gleichzeitig: der Tracking-Code, Formulare, ein Chat und manchmal ein eigenes Cookie-Banner. Datenschutzrechtlich musst du diese Teile getrennt betrachten.

Der **Tracking-Code** lädt ein Skript von `js.hs-scripts.com`, das weitere Dateien von `js.hs-analytics.net` nachlädt. Er setzt Cookies wie `__hstc` und `hubspotutk`. Damit erkennt HubSpot Besucher wieder und zeichnet auf, welche Seiten sie aufrufen. Füllt jemand später ein Formular aus, verknüpft HubSpot die frühere Besuchshistorie mit dem Kontakt im CRM. Aus einem anonymen Besucher wird so ein Profil mit Namen.

Für diese Cookies brauchst du nach § 25 TDDDG eine Einwilligung. Auch für die Auswertung des Surfverhaltens zu Marketingzwecken ist die Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO die passende Rechtsgrundlage.

Die **Formulare** und das **CRM** sind ein anderer Fall. Hier verarbeitet HubSpot Daten in deinem Auftrag. Dafür brauchst du einen Auftragsverarbeitungsvertrag nach Art. 28 DSGVO. HubSpot stellt einen solchen Vertrag bereit.

Da HubSpot ein US-Unternehmen ist, gelten für Übermittlungen in die USA die Regeln der Art. 44 ff. DSGVO.

## So prüfst du deine Website

1. Gib deine Adresse in den Online-Scanner ein.
2. Erscheint unter „Marketing / Werbung“ der Eintrag „HubSpot“, lädt mindestens ein Teil von HubSpot vor der Einwilligung.
3. Schau dir die Cookies an. `__hstc`, `__hssc` oder `hubspotutk` zeigen, dass das Tracking ohne Zustimmung läuft.
4. Prüfe Seiten mit Formularen und den Chat getrennt. Steht „Formulardaten gehen an Drittanbieter“ im Ergebnis, sendet ein Formular direkt an HubSpot.
5. Mit der Chrome-Erweiterung prüfst du die Seite im Browser. Lehne im Banner alles ab und prüfe erneut. Tauchen die HubSpot-Cookies dann noch auf, trackt der Code trotz Ablehnung.

## So behebst du es

### Tracking erst nach Zustimmung

HubSpot hat in den Einstellungen für Datenschutz und Einwilligung eine Option, die Tracking-Cookies erst nach Zustimmung setzt. Aktiviere sie, wenn du das Banner von HubSpot nutzt. Teste danach mit einem frischen Browserprofil, ob vor dem Klick auf „Akzeptieren“ wirklich keine HubSpot-Cookies entstehen.

Nutzt du ein eigenes Consent-Tool, lade den Tracking-Code nur darüber, in der Kategorie Marketing. Entferne die feste Einbindung aus Theme oder Plugin. Achte darauf, dass das WordPress-Plugin von HubSpot den Code nicht zusätzlich einfügt.

### Formulare datensparsam einbinden

Das eingebettete HubSpot-Formular lädt Skripte von `js.hsforms.net`. Prüfe, ob dabei schon Cookies gesetzt werden. Eine Alternative ist ein eigenes Formular auf deinem Server. Es überträgt die Daten erst nach dem Absenden per Schnittstelle an HubSpot. Setze am Formular einen Hinweis auf deine Datenschutzerklärung.

### Chat absichern

Der Chat von HubSpot lädt ebenfalls beim Seitenaufruf. Wie du Chat-Widgets erst nach einem Klick startest, steht im Artikel [Chat-Widgets DSGVO-konform einbinden](/de/blog/chat-widgets-dsgvo).

### Verträge und Datenschutzerklärung

Schließe den Auftragsverarbeitungsvertrag ab und lege ihn ab. Beschreibe in der Datenschutzerklärung nach Art. 13 DSGVO, welche HubSpot-Funktionen du nutzt, mit welcher Rechtsgrundlage und wie lange du Daten speicherst.
