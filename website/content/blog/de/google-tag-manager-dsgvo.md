---
titel: Google Tag Manager und die DSGVO
beschreibung: Der Tag Manager setzt selbst keine Cookies, lädt aber von Google-Servern und spielt andere Tracker aus. Worauf du bei der Einrichtung achten musst.
kategorie: Analyse
datum: 2026-11-23
dienste: [gtm]
bild_suche: code on screen
bild: /img/blog/google-tag-manager-dsgvo.jpg
bild_alt: Monitor mit Quellcode in einem dunklen Editor
bild_credit: "Foto: Harshit Katiyar auf Unsplash"
bild_quelle: https://unsplash.com/photos/computer-screen-displaying-lines-of-code-5sLNGV2EFRM
bild_original: https://images.unsplash.com/photo-1770734360042-676ef707d022
kurz: Der Google Tag Manager lädt von Google-Servern und überträgt dabei die IP-Adresse. Viele Datenschützer halten ihn deshalb für einwilligungspflichtig. Lade ihn erst nach Zustimmung oder ersetze ihn.
faq:
  - frage: Der Tag Manager setzt doch keine Cookies?
    antwort: Richtig, der Container selbst setzt in der Regel keine. Beim Laden gehen aber IP-Adresse und Browserdaten an Google. Außerdem spielt er oft Tracker aus, die Cookies setzen.
  - frage: Kann ich den Consent Mode über den Tag Manager steuern?
    antwort: Ja, technisch geht das. Dafür muss der Tag Manager aber bereits geladen sein. Genau dieses Laden halten viele Datenschützer ohne Einwilligung für unzulässig.
  - frage: Hilft serverseitiges Tagging?
    antwort: Ein serverseitiger Container auf eigener Domain verringert direkte Verbindungen zu Google. Die Einwilligungspflicht für Tracking entfällt dadurch nicht.
---

## Was ist das Problem?

Der Google Tag Manager ist ein Container, der andere Skripte ausspielt: Analytics, Werbe-Pixel, Heatmaps. Er selbst wird von `googletagmanager.com` geladen. Dabei erhält Google IP-Adresse und Browserdaten.

Viele Datenschutzbehörden und Gerichte sehen schon dieses Laden als einwilligungspflichtig an. Dazu kommt ein praktisches Risiko: Im Tag Manager lassen sich Tracker an der Einwilligung vorbei ausspielen, wenn ein Trigger falsch eingestellt ist.

## So prüfst du deine Website

1. Prüfe die Startseite mit dem Scanner.
2. „Google Tag Manager“ unter Tag-Manager zeigt, dass der Container vor der Einwilligung lädt.
3. Schau dir an, welche weiteren Dienste im Ergebnis auftauchen. Oft kommen sie über den Tag Manager.

## So behebst du es

- **Container erst nach Einwilligung laden:** Hinterlege den Tag Manager im Consent-Tool. Dann laden er und alles, was er ausspielt, erst nach Zustimmung.
- **Trigger prüfen:** Jeder Tag braucht eine Bedingung, die an die passende Einwilligungskategorie gekoppelt ist.
- **Brauchst du ihn wirklich?** Viele kleine Websites nutzen den Tag Manager nur für ein einziges Analytics-Skript. Das lässt sich auch direkt und einwilligungsgesteuert einbinden.
