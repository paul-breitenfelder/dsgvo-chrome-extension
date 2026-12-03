---
titel: Plausible, Matomo und Co. – Webanalyse ohne Cookie-Banner
beschreibung: Cookielose Webanalyse misst Besucherzahlen ohne Einwilligung. Welche Tools es gibt und was du trotzdem beachten musst.
kategorie: Analyse
datum: 2026-11-20
dienste: [plausible, matomo, matomocloud, umami, pirsch, simpleanalytics, fathom]
bild_suche: charts minimal desk
bild: /img/blog/cookielose-webanalyse.jpg
bild_alt: Handgezeichnetes Liniendiagramm auf Papier mit Lineal und zwei Stiften
bild_credit: "Foto: Isaac Smith auf Unsplash"
bild_quelle: https://unsplash.com/photos/line-graph-with-ruler-and-pens-6EnTPvPPL6I
bild_original: https://images.unsplash.com/photo-1543286386-713bdd548da4
kurz: Cookielose Tools wie Plausible, Pirsch oder Matomo ohne Cookies messen Besuche, ohne etwas auf dem Gerät zu speichern. Eine Einwilligung ist dann in der Regel nicht nötig. Die Datenschutzerklärung musst du trotzdem ergänzen.
faq:
  - frage: Warum ist für cookielose Analyse keine Einwilligung nötig?
    antwort: § 25 TDDDG verlangt eine Einwilligung für das Speichern und Auslesen von Informationen auf dem Gerät. Cookielose Tools tun das nicht. Die Verarbeitung lässt sich dann meist auf ein berechtigtes Interesse stützen.
  - frage: Ist Matomo automatisch cookielos?
    antwort: Nein. Matomo setzt standardmäßig Cookies. Du musst sie in der Konfiguration abschalten, etwa mit disableCookies.
  - frage: Muss ich die Tools in der Datenschutzerklärung nennen?
    antwort: Ja. Nenne Anbieter, Zweck, Rechtsgrundlage und welche Daten verarbeitet werden.
  - frage: Darf ich Besuchern ein Widerspruchsrecht geben?
    antwort: Bei berechtigtem Interesse haben Besucher ein Widerspruchsrecht nach Art. 21 DSGVO. Viele Tools respektieren außerdem die Einstellung „Do Not Track“ oder bieten einen Opt-out.
---

## Was ist das Problem?

Klassische Analyse-Tools wie Google Analytics brauchen Cookies und damit eine Einwilligung. Viele Besucher lehnen ab. Die Statistik wird lückenhaft, und der Banner kostet Vertrauen.

Cookielose Tools zählen Besuche, ohne Kennungen im Browser zu speichern. Sie bilden zum Beispiel einen täglich wechselnden Hash aus IP-Adresse und Browserdaten. Daraus lassen sich keine Profile über mehrere Tage bilden.

## Welche Tools gibt es?

| Tool | Sitz | Hinweis |
| --- | --- | --- |
| Plausible | EU | cookielos, einfaches Dashboard, kostenpflichtig oder selbst gehostet |
| Pirsch | Deutschland | cookielos, Server in Deutschland |
| Matomo | selbst gehostet oder Cloud | Cookies müssen abgeschaltet werden |
| Simple Analytics | EU | cookielos |
| Umami | selbst gehostet oder Cloud | cookielos |

Der DSGVO-Scanner selbst nutzt Plausible, um Seitenaufrufe anonym zu zählen.

## So prüfst du deine Website

1. Prüfe deine Startseite mit dem Scanner.
2. Ein datenschutzfreundliches Tool erscheint im Ergebnis, wird aber nicht als kritisch gewertet.
3. Meldet der Scanner bei Matomo Cookies, ist die cookielose Einstellung nicht aktiv.

## So stellst du um

- Wähle ein Tool mit Servern in der EU.
- Prüfe die Einstellungen: keine Cookies, keine vollständigen IP-Adressen.
- Ergänze die Datenschutzerklärung und entferne das alte Tool vollständig, auch aus dem Tag Manager.
