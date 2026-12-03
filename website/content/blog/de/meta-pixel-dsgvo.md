---
titel: Meta Pixel DSGVO-konform einsetzen
beschreibung: Der Meta Pixel misst Werbeerfolg und baut Zielgruppen auf. Warum er nie vor der Einwilligung laden darf und was für die Conversions API gilt.
kategorie: Marketing
datum: 2026-11-24
dienste: [metapixel, fbplugin]
bild_suche: social media marketing phone
bild: /img/blog/meta-pixel-dsgvo.jpg
bild_alt: Hand hält ein Smartphone mit Social-Media-Feed neben einem Laptop
bild_credit: "Foto: Karolina Grabowska auf Unsplash"
bild_quelle: https://unsplash.com/photos/hand-holding-phone-next-to-laptop-on-desk-j9cpbhmwPkM
bild_original: https://images.unsplash.com/photo-1754834760252-3e01df56850c
kurz: Der Meta Pixel überträgt Besuchsdaten an Meta und setzt Cookies. Er darf nur nach ausdrücklicher Einwilligung laden. Als Websitebetreiber bist du dabei mitverantwortlich.
faq:
  - frage: Bin ich für die Daten verantwortlich, die Meta sammelt?
    antwort: Für das Erheben und Übermitteln auf deiner Seite ja. Der EuGH hat 2019 im Fall Fashion ID entschieden, dass Websitebetreiber und Facebook dabei gemeinsam verantwortlich sind.
  - frage: Brauche ich für die Conversions API keine Einwilligung?
    antwort: Die Conversions API sendet Daten von deinem Server an Meta. Auch das braucht eine Rechtsgrundlage, in der Praxis meist die Einwilligung.
  - frage: Ist der „Gefällt mir“-Button erlaubt?
    antwort: Nur nach Einwilligung oder als einfacher Link. Das eingebettete Plugin lädt sonst schon beim Seitenaufruf Daten von Meta.
---

## Was ist das Problem?

Der Meta Pixel lädt ein Skript von `connect.facebook.net` und schickt bei jedem Seitenaufruf Ereignisse an Meta. Dazu gehören die besuchte Seite, Browserdaten und Kennungen aus Cookies wie `_fbp`. Meta nutzt die Daten für Werbung und Zielgruppen.

Das ist klassisches Marketing-Tracking. Es braucht eine Einwilligung nach § 25 TDDDG und Art. 6 Abs. 1 lit. a DSGVO. Nach der Fashion-ID-Entscheidung des EuGH (C-40/17) bist du für die Erhebung auf deiner Website mit Meta gemeinsam verantwortlich.

## So prüfst du deine Website

1. Prüfe die Startseite mit dem Scanner.
2. „Meta Pixel (Facebook)“ unter Marketing oder ein Cookie `_fbp` zeigen, dass der Pixel ohne Einwilligung lädt.
3. Prüfe auch Danke-Seiten nach Kauf oder Anfrage, dort sitzen oft zusätzliche Ereignisse.

## So behebst du es

- **Nur nach Einwilligung laden:** Hinterlege den Pixel im Consent-Tool in der Kategorie Marketing. Er darf erst nach „Akzeptieren“ geladen werden.
- **Nicht über Umwege laden:** Wird der Pixel über den Google Tag Manager ausgespielt, muss auch der Trigger an die Einwilligung gekoppelt sein.
- **Datenschutzerklärung ergänzen:** Nenne die gemeinsame Verantwortlichkeit mit Meta und verweise auf die Vereinbarung, die Meta dafür bereitstellt.
- **Social Plugins ersetzen:** Ersetze eingebettete Like- und Share-Buttons durch einfache Links mit Symbol.
