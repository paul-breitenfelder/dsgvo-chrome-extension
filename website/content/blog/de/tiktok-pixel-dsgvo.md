---
titel: TikTok Pixel DSGVO-konform einbinden
beschreibung: Der TikTok Pixel misst Werbeerfolg und baut Zielgruppen auf. Was dabei an TikTok geht, warum du eine Einwilligung brauchst und wie du eingebettete Videos absicherst.
kategorie: Marketing
datum: 2026-11-28
dienste: [tiktok]
bild_suche: smartphone social media
bild: /img/blog/tiktok-pixel-dsgvo.jpg
bild_alt: Smartphone auf einem Stativ filmt eine Szene im Studio
bild_credit: "Foto: Roman Manshin auf Unsplash"
bild_quelle: https://unsplash.com/photos/a-phone-is-filming-a-scene-with-a-tripod-Hmoz8oI53wo
bild_original: https://images.unsplash.com/photo-1744135995241-3afc337786fd
kurz: Der TikTok Pixel überträgt Besuchsdaten an TikTok und setzt Cookies wie _ttp. Er darf nur nach einer Einwilligung laden. Auch eingebettete TikTok-Videos laden Daten vom Anbieter und gehören hinter eine Zwei-Klick-Lösung.
faq:
  - frage: Wo verarbeitet TikTok die Daten?
    antwort: Für Nutzer im EWR ist eine Gesellschaft in Irland zuständig. TikTok gibt aber selbst an, dass Daten auch außerhalb des EWR verarbeitet werden können. Lies die aktuellen Angaben in TikToks Datenschutzbedingungen und übernimm sie in deine Datenschutzerklärung.
  - frage: Reicht es, den Pixel im Banner unter „Statistik“ einzuordnen?
    antwort: Nein. Der Pixel dient Werbung und Zielgruppen. Ordne ihn ehrlich der Kategorie Marketing zu. Eine falsche Einordnung macht die Einwilligung angreifbar.
  - frage: Darf ich einen Link auf mein TikTok-Profil setzen?
    antwort: Ja. Ein einfacher Link mit lokal gespeichertem Symbol überträgt keine Daten, solange niemand darauf klickt.
  - frage: Brauche ich für die Events API keine Einwilligung?
    antwort: Doch. Bei der Events API schickt dein Server die Daten an TikTok. Das ändert nichts daran, dass du eine Rechtsgrundlage brauchst. In der Praxis ist das die Einwilligung.
---

## Was ist das Problem?

Schaltest du Anzeigen auf TikTok, willst du wissen, ob daraus Käufe oder Anfragen entstehen. Dafür gibt es den TikTok Pixel. Er lädt ein Skript von `analytics.tiktok.com` und meldet Ereignisse wie Seitenaufrufe, Klicks auf „In den Warenkorb“ oder abgeschlossene Bestellungen.

Dabei gehen IP-Adresse, Browserdaten, die besuchte Seite und Kennungen an TikTok. Der Pixel setzt Cookies wie `_ttp`, um Besucher wiederzuerkennen. TikTok nutzt die Daten, um Anzeigen auszuspielen und Zielgruppen zu bilden. Mit der Funktion für erweiterten Abgleich können zusätzlich gehashte E-Mail-Adressen oder Telefonnummern übertragen werden. Auch gehashte Werte bleiben personenbezogen.

Für Cookies und ähnliche Kennungen brauchst du nach § 25 TDDDG eine Einwilligung. Die Übermittlung an TikTok braucht eine Rechtsgrundlage nach Art. 6 DSGVO. Für Werbung ist das in der Praxis die Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO. Für das Erheben auf deiner Website bist du zudem mit TikTok gemeinsam verantwortlich nach Art. 26 DSGVO.

Ein zweiter Punkt sind eingebettete TikTok-Videos. Auch sie laden beim Seitenaufruf Inhalte von TikTok. Damit fließen Daten, bevor der Besucher etwas anklickt.

Werden Daten in Länder außerhalb des EWR übermittelt, gelten zusätzlich die Regeln der Art. 44 ff. DSGVO. Für Länder ohne Angemessenheitsbeschluss sind dafür eigene Garantien nötig.

## So prüfst du deine Website

1. Gib deine Adresse in den Online-Scanner ein.
2. Erscheint unter „Marketing / Werbung“ der Eintrag „TikTok Pixel“, lädt der Pixel oder ein Video vor der Einwilligung.
3. Cookies wie `_ttp` oder `ttwid` unter „Tracking-/Marketing-Cookies“ bestätigen das.
4. Prüfe auch Produktseiten, den Warenkorb und die Bestellbestätigung. Shop-Plugins bauen den Pixel dort oft automatisch ein.
5. Mit der Chrome-Erweiterung prüfst du die Seite direkt im Browser. Lehne im Banner alles ab und prüfe erneut. Ist TikTok dann noch da, ignoriert die Einbindung die Ablehnung.

## So behebst du es

### Pixel an die Einwilligung koppeln

Lade den TikTok Pixel nur über dein Consent-Tool in der Kategorie Marketing. Prüfe Shop-Systeme besonders genau. Viele Erweiterungen für Shopify, WooCommerce oder Shopware fügen den Pixel selbst ein. Schalte diese Einbindung ab oder sorge dafür, dass die Erweiterung die Entscheidung aus dem Banner beachtet.

Lädst du den Pixel über den Google Tag Manager, muss der Trigger an die Marketing-Einwilligung gebunden sein.

### Videos per Klick laden

Zeige statt des eingebetteten Videos ein lokal gespeichertes Vorschaubild mit einem kurzen Hinweis. Zum Beispiel: „Beim Abspielen werden Daten an TikTok übertragen.“ Erst nach dem Klick lädt der Player. Viele Consent-Tools bieten dafür einen Content Blocker. Alternativ verlinkst du einfach auf das Video. Sind es deine eigenen Clips, kannst du sie auch als MP4 selbst hosten.

### Datenschutzerklärung ergänzen

Beschreibe den Pixel nach Art. 13 DSGVO. Nenne Zweck, Rechtsgrundlage, Cookies und Speicherdauer. Gib an, dass TikTok Daten auch außerhalb des EWR verarbeiten kann, und weise auf die gemeinsame Verantwortlichkeit hin.
