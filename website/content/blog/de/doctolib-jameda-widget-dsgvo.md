---
titel: Doctolib- und jameda-Widget auf der Praxis-Website DSGVO-konform nutzen
beschreibung: Terminbuchung und Bewertungssiegel auf der Praxis-Website. Warum hier Gesundheitsdaten im Spiel sind und wie du Widgets so einbindest, dass vor dem Klick nichts übertragen wird.
kategorie: Einbettungen
datum: 2026-11-22
dienste: [doctolib, jameda]
bild_suche: doctor office reception
bild: /img/blog/doctolib-jameda-widget-dsgvo.jpg
bild_alt: Stethoskop, Fieberthermometer und Tabletten auf einem Holztisch
bild_credit: "Foto: Kristine Wook auf Unsplash"
bild_quelle: https://unsplash.com/photos/black-and-silver-stethoscope-on-brown-wooden-table-kIZCzaf0jko
bild_original: https://images.unsplash.com/photo-1606618871497-d848be8dc159
kurz: Buchungs- und Bewertungs-Widgets laden schon beim Seitenaufruf Daten vom Anbieter. Auf einer Praxis-Website kann schon der Besuch etwas über die Gesundheit verraten. Ersetze Widgets durch einen Button mit Link oder lade sie erst nach einem Klick.
faq:
  - frage: Ist ein Link auf meine Doctolib-Buchungsseite erlaubt?
    antwort: Ja. Ein einfacher Link oder Button überträgt erst Daten, wenn Patienten darauf klicken und die Seite des Anbieters öffnen. Speichere Logos und Symbole dafür auf deinem eigenen Server.
  - frage: Brauche ich einen Auftragsverarbeitungsvertrag mit Doctolib?
    antwort: Für die Terminverwaltung verarbeitet der Anbieter Patientendaten für deine Praxis. Prüfe deinen Vertrag, ob eine Vereinbarung nach Art. 28 DSGVO enthalten ist, und lege sie zu deinen Unterlagen.
  - frage: Darf ich auf einer Praxis-Website Google Analytics oder den Meta Pixel nutzen?
    antwort: Rechtlich nur mit Einwilligung. Auf Praxis-Websites ist davon trotzdem abzuraten. Schon der Aufruf bestimmter Seiten kann auf eine Erkrankung hindeuten. Eine Statistik ohne Cookies auf deinem eigenen Server ist die sicherere Wahl.
  - frage: Ist das jameda-Siegel ein Problem, obwohl jameda in Deutschland sitzt?
    antwort: Der Sitz löst nur die Frage der Drittlandübermittlung. Das Siegel lädt trotzdem beim Seitenaufruf von jameda-Servern. Dafür brauchst du eine Rechtsgrundlage. Ein lokal gespeichertes Bild mit Link vermeidet das.
---

## Was ist das Problem?

Viele Arztpraxen, Zahnarztpraxen und Therapiepraxen binden auf ihrer Website ein Buchungs-Widget von Doctolib oder ein Bewertungssiegel von jameda ein. Das ist praktisch für Patienten. Technisch lädt der Browser dabei aber schon beim Seitenaufruf Skripte, Bilder oder ein ganzes Fenster vom Anbieter. Der Anbieter erhält die IP-Adresse, Browserdaten und die Adresse der Seite.

Auf einer gewöhnlichen Website wäre das ein normales Einbettungsproblem. Auf einer Praxis-Website kommt etwas hinzu. Schon die Tatsache, dass jemand die Seite einer Fachpraxis besucht oder dort einen Termin bucht, kann etwas über seine Gesundheit verraten. Das gilt besonders für Psychotherapie, Onkologie, Suchtmedizin oder Kinderwunschbehandlung.

Gesundheitsdaten gehören zu den besonderen Kategorien nach Art. 9 DSGVO. Sie dürfen nur ausnahmsweise verarbeitet werden, zum Beispiel mit ausdrücklicher Einwilligung oder für die Gesundheitsversorgung. Der EuGH legt den Begriff weit aus. Er hat entschieden, dass schon Bestelldaten für apothekenpflichtige Arzneimittel Gesundheitsdaten sein können (Urteil vom 4. Oktober 2024, C-21/23). Für Praxis-Websites heißt das: Was über deine Seite an Dritte fließt, solltest du besonders knapp halten.

Dazu kommen die allgemeinen Regeln. Speichert oder liest ein Widget Informationen im Browser, brauchst du nach § 25 TDDDG eine Einwilligung. Die Übermittlung an den Anbieter braucht eine Rechtsgrundlage nach Art. 6 DSGVO, bei Gesundheitsbezug zusätzlich nach Art. 9 DSGVO. Und deine ärztliche Schweigepflicht gilt auch online.

## So prüfst du deine Website

1. Gib deine Startseite und die Seite mit der Terminbuchung in den Online-Scanner ein.
2. Erscheint unter „Eingebettete Inhalte“ der Eintrag „Doctolib-Widget“ oder „jameda-Widget“, lädt das Widget vor jedem Klick.
3. Schau auch unter „Analyse / Tracking“ und „Marketing / Werbung“. Auf einer Praxis-Website sollte dort möglichst nichts stehen.
4. Prüfe die Fußzeile. Bewertungssiegel stehen dort oft auf jeder Unterseite.
5. Mit der Chrome-Erweiterung prüfst du jede Seite, die du gerade offen hast. Das hilft bei Unterseiten für einzelne Behandlungen.

## So behebst du es

### Button statt Widget

Die einfachste Lösung ist ein gut sichtbarer Button „Termin online buchen“. Er verlinkt auf deine Profilseite beim Anbieter. Dort gelten dessen Datenschutzhinweise. Auf deiner Website lädt nichts vom Anbieter. Das Logo speicherst du auf deinem eigenen Server.

### Widget nur nach Klick

Willst du das Widget direkt auf der Seite behalten, lade es erst nach einem Klick. Zeige vorher einen Platzhalter mit Hinweis, etwa: „Beim Öffnen der Terminbuchung werden Daten an Doctolib übertragen.“ Viele Consent-Tools haben dafür einen Content Blocker.

### Siegel als Bild

Ersetze das eingebettete jameda-Siegel durch ein lokal gespeichertes Bild mit Link auf dein Profil. Prüfe in den Nutzungsbedingungen des Anbieters, ob und wie du das Siegel so verwenden darfst.

### Kein Tracking auf der Praxis-Website

Verzichte auf Werbe-Pixel und Tracking. Wenn du Besucherzahlen brauchst, nutze eine cookielose Statistik auf deinem eigenen Server. Mehr dazu im Artikel [Cookielose Webanalyse](/de/blog/cookielose-webanalyse).

### Verträge und Datenschutzerklärung

Prüfe deinen Vertrag für die Terminverwaltung auf eine Vereinbarung nach Art. 28 DSGVO. Nenne in der Datenschutzerklärung nach Art. 13 DSGVO, welche Dienste du einbindest, wann sie laden und auf welcher Rechtsgrundlage. Gerade bei Gesundheitsdaten lohnt sich eine Prüfung durch deinen Datenschutzbeauftragten oder eine Fachanwältin.
