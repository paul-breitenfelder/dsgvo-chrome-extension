---
titel: Calendly DSGVO-konform nutzen
beschreibung: Online-Terminbuchung mit Calendly spart Zeit. So bindest du den US-Dienst ein, ohne beim Seitenaufruf Daten zu übertragen.
kategorie: Einbettungen
datum: 2026-11-21
dienste: [calendly, typeform]
bild_suche: calendar planning desk
bild: /img/blog/calendly-dsgvo.jpg
bild_alt: Aufgeschlagener Monatsplaner auf einem Holzschreibtisch
bild_credit: "Foto: Eric Rothermel auf Unsplash"
bild_quelle: https://unsplash.com/photos/open-monthly-planner-on-wooden-desk-FoKO4DpXamQ
bild_original: https://images.unsplash.com/photo-1435527173128-983b87201f4d
kurz: Das eingebettete Calendly-Widget lädt schon beim Seitenaufruf Daten vom US-Anbieter. Verlinke stattdessen auf deine Buchungsseite oder lade das Widget erst nach einem Klick.
faq:
  - frage: Ist Calendly unter dem Data Privacy Framework zertifiziert?
    antwort: Prüfe den aktuellen Stand auf dataprivacyframework.gov. Die Zertifizierung regelt nur die Übermittlung in die USA. Die Einwilligung für Cookies ersetzt sie nicht.
  - frage: Brauche ich einen Auftragsverarbeitungsvertrag?
    antwort: Ja. Calendly verarbeitet in deinem Auftrag Namen und Kontaktdaten der Buchenden. Den Vertrag stellt der Anbieter bereit.
  - frage: Gibt es Alternativen aus der EU?
    antwort: Ja, es gibt mehrere Terminbuchungsdienste mit Servern in der EU. Für Arztpraxen sind auch Praxis-Plattformen verbreitet. Prüfe dort ebenso, was beim Einbetten geladen wird.
---

## Was ist das Problem?

Das Inline-Widget von Calendly lädt Skripte und Inhalte von `calendly.com`. Dabei gehen IP-Adresse und Browserdaten an den Anbieter in den USA, oft werden Cookies gesetzt. Das passiert beim Seitenaufruf, auch wenn niemand einen Termin bucht.

Für die Buchung selbst ist die Datenverarbeitung zur Vertragsanbahnung nötig. Für das automatische Laden beim Seitenaufruf gilt das nicht.

## So prüfst du deine Website

1. Prüfe die Seite, auf der das Buchungs-Widget steht.
2. „Calendly“ unter eingebetteten Inhalten zeigt, dass das Widget ohne Einwilligung lädt.
3. Prüfe auch Pop-up-Varianten. Sie laden das Skript oft schon auf jeder Seite.

## So behebst du es

- **Link statt Widget:** Ein Button „Termin buchen“, der deine Calendly-Seite öffnet, überträgt erst nach dem Klick Daten.
- **Widget nach Klick:** Mit einer Zwei-Klick-Lösung lädt das Widget erst, wenn jemand einen Termin buchen will.
- **Datenschutzerklärung:** Nenne Calendly als Empfänger, den Zweck und die Übermittlung in die USA.

Dasselbe gilt für eingebettete Formulare von Typeform und ähnlichen Diensten.
