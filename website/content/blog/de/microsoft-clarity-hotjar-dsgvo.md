---
titel: Microsoft Clarity und Hotjar im Datenschutz-Check
beschreibung: Session Recordings und Heatmaps zeigen, wie Besucher deine Seite nutzen. Warum diese Tools besonders sensibel sind und wie du sie sicher einsetzt.
kategorie: Analyse
datum: 2026-11-22
dienste: [clarity, hotjar]
bild_suche: mouse cursor screen
bild: /img/blog/microsoft-clarity-hotjar-dsgvo.jpg
bild_alt: Hand hält eine weiße kabellose Computermaus
bild_credit: "Foto: Markus Spiske auf Unsplash"
bild_quelle: https://unsplash.com/photos/person-holding-white-cordless-computer-mouse-givZa50I9HA
bild_original: https://images.unsplash.com/photo-1511619203235-41ec2fe54782
kurz: Clarity und Hotjar zeichnen Mausbewegungen, Klicks und Scrollen auf. Das ist umfassendes Tracking und braucht immer eine Einwilligung. Masking für Formulare und sensible Inhalte ist Pflicht.
faq:
  - frage: Braucht Microsoft Clarity eine Einwilligung?
    antwort: Ja. Clarity setzt Kennungen im Browser und wertet das Verhalten aus. Microsoft verlangt für Besucher aus dem EWR inzwischen selbst ein Einwilligungssignal.
  - frage: Sieht Hotjar, was Besucher in Formulare tippen?
    antwort: Standardmäßig maskiert Hotjar Eingaben in Formularfeldern. Prüfe trotzdem, ob auch andere sensible Inhalte wie Namen oder Gesundheitsdaten maskiert sind.
  - frage: Gibt es Heatmaps ohne Einwilligung?
    antwort: Einfache, cookielose Klickzählungen sind mit manchen Tools möglich. Echte Session Recordings ohne Einwilligung sind nicht zu empfehlen.
---

## Was ist das Problem?

Tools für Session Recordings zeichnen auf, was Besucher auf deiner Seite tun: wohin sie klicken, wie weit sie scrollen, wo sie zögern. Microsoft Clarity setzt dafür Kennungen wie `_clck` und `_clsk`. Hotjar setzt eigene Cookies.

Das ist eine besonders tiefgehende Auswertung des Verhaltens. Ohne Einwilligung ist sie nach § 25 TDDDG und der DSGVO nicht zulässig. Bei Clarity kommt die Übermittlung an Microsoft in den USA hinzu.

## So prüfst du deine Website

1. Prüfe die Startseite mit dem Scanner.
2. „Microsoft Clarity“ oder „Hotjar“ unter Analyse / Tracking zeigt, dass das Tool ohne Einwilligung lädt.
3. Der Scanner meldet auch die zugehörigen Cookies.

## So behebst du es

- **Nur nach Einwilligung laden:** Hinterlege das Tool im Consent-Tool in der Kategorie Statistik oder Analyse.
- **Masking einschalten:** Maskiere alle Formularfelder und Bereiche mit personenbezogenen Daten, etwa Kundenkonten.
- **Aufzeichnung begrenzen:** Zeichne nur die Seiten auf, die du wirklich verbessern willst, und lösche Aufnahmen nach kurzer Zeit.
- **Gesundheitsdaten:** Arztpraxen und Gesundheitsanbieter sollten auf Session Recordings verzichten. Schon der Besuch bestimmter Seiten kann Rückschlüsse auf die Gesundheit erlauben.
