---
titel: LinkedIn Insight Tag DSGVO-konform einsetzen
beschreibung: Der LinkedIn Insight Tag misst Kampagnen und erkennt Besucher wieder. Warum er nur nach Einwilligung laden darf und was du in der Datenschutzerklärung brauchst.
kategorie: Marketing
datum: 2026-11-29
dienste: [linkedin]
bild_suche: business networking office
bild: /img/blog/linkedin-insight-tag-dsgvo.jpg
bild_alt: Laptop auf einem Holztisch im Besprechungsraum, Ansicht von oben
bild_credit: "Foto: Jakub Żerdzicki auf Unsplash"
bild_quelle: https://unsplash.com/photos/a-laptop-computer-sitting-on-top-of-a-wooden-table-hoPRqT3Zid0
bild_original: https://images.unsplash.com/photo-1731910275165-5e5e4052d28d
kurz: Der LinkedIn Insight Tag schickt Besuchsdaten an LinkedIn und setzt Cookies. Ohne Einwilligung ist das unzulässig. Lade das Tag nur über dein Consent-Tool und ersetze eingebettete Share-Buttons durch einfache Links.
faq:
  - frage: Ist der Insight Tag nicht anonym, weil ich nur Statistiken sehe?
    antwort: Du siehst zwar nur zusammengefasste Zahlen. LinkedIn selbst ordnet die Besuche aber Kennungen und oft auch Mitgliedskonten zu. Für die Rechtslage zählt, was beim Besucher passiert, nicht was im Dashboard ankommt.
  - frage: Brauche ich für B2B-Websites keine Einwilligung?
    antwort: Doch. § 25 TDDDG und die DSGVO unterscheiden nicht zwischen Privatkunden und Geschäftskunden. Auch Mitarbeiter von Unternehmen sind natürliche Personen.
  - frage: Ist ein Link zu meiner LinkedIn-Unternehmensseite erlaubt?
    antwort: Ja. Ein einfacher Link mit Symbol überträgt erst Daten, wenn jemand darauf klickt. Lade das Symbol von deinem eigenen Server.
  - frage: Wohin gehen die Daten?
    antwort: Für Nutzer in der EU ist LinkedIn Ireland zuständig. Daten können aber auch an LinkedIn in den USA gehen. Ob der Anbieter aktuell unter dem EU-US Data Privacy Framework zertifiziert ist, prüfst du unter dataprivacyframework.gov.
---

## Was ist das Problem?

Mit dem LinkedIn Insight Tag misst du, wie gut deine LinkedIn-Kampagnen wirken. Er liefert auch Daten für Retargeting und Statistiken zu Branchen und Positionen deiner Besucher. Gerade im B2B-Marketing ist er weit verbreitet.

Das Tag lädt ein Skript von `snap.licdn.com` und sendet Ereignisse an `px.ads.linkedin.com`. Dabei gehen IP-Adresse, Browserdaten, die besuchte Seite und Kennungen aus Cookies an LinkedIn. Ist der Besucher bei LinkedIn eingeloggt, kann LinkedIn den Besuch seinem Konto zuordnen. Genau darauf beruhen die Auswertungen nach Branche oder Firmengröße.

Das Speichern und Auslesen von Cookies braucht nach § 25 TDDDG eine Einwilligung. Die Übermittlung an LinkedIn braucht eine Rechtsgrundlage nach Art. 6 DSGVO. Für Werbung und Retargeting ist das die Einwilligung. Ein berechtigtes Interesse trägt solches Tracking in der Regel nicht.

Dazu kommt die Frage der Verantwortung. Du entscheidest, dass die Daten auf deiner Website erhoben und an LinkedIn gegeben werden. Für diesen Schritt bist du mit LinkedIn gemeinsam verantwortlich im Sinne von Art. 26 DSGVO. So hat der EuGH es für ein ähnliches Plugin von Facebook im Fall Fashion ID entschieden (Urteil vom 29. Juli 2019, C-40/17).

## So prüfst du deine Website

1. Gib deine Adresse in den Online-Scanner ein.
2. Steht unter „Marketing / Werbung“ der Eintrag „LinkedIn Insight Tag“, lädt das Tag vor der Einwilligung.
3. Achte unter den Cookies auf Namen, die mit `li_` beginnen, oder auf `bcookie` und `lidc`.
4. Prüfe auch Landingpages, die du nur für Kampagnen nutzt. Dort ist das Tag oft separat eingebaut.
5. Die Chrome-Erweiterung prüft die Seite, die du gerade offen hast. Lehne im Banner alles ab und prüfe erneut. So siehst du, ob das Tag die Ablehnung respektiert.

## So behebst du es

### Nur nach Einwilligung laden

Binde den Insight Tag ausschließlich über dein Consent-Tool ein. Ordne ihn der Kategorie Marketing zu. Viele Consent-Tools haben LinkedIn bereits als Vorlage. Entferne danach jede feste Einbindung aus Theme, Plugin oder Tag Manager. Sonst lädt das Tag doppelt, einmal mit und einmal ohne Einwilligung.

Nutzt du den Google Tag Manager, prüfe den Trigger. Er darf erst feuern, wenn der Besucher Marketing zugestimmt hat.

### Share-Buttons ersetzen

Das offizielle Share-Plugin lädt Skripte von `platform.linkedin.com`. Damit fließen schon beim Seitenaufruf Daten. Ersetze es durch einen einfachen Link auf die Teilen-Funktion von LinkedIn. Das Symbol speicherst du lokal.

### Conversions API mit Bedacht

LinkedIn bietet auch eine Conversions API an. Dabei sendet dein Server die Ereignisse direkt an LinkedIn. Das umgeht keine Regeln. Auch hier brauchst du eine Rechtsgrundlage, in der Praxis die Einwilligung.

### Datenschutzerklärung ergänzen

Nenne den Insight Tag in der Datenschutzerklärung nach Art. 13 DSGVO. Beschreibe Zweck, Cookies, Speicherdauer und die mögliche Übermittlung in die USA. Weise auf die gemeinsame Verantwortlichkeit hin. Prüfe in den Werbebedingungen von LinkedIn, welche Vereinbarung dafür gilt, und verlinke sie.
