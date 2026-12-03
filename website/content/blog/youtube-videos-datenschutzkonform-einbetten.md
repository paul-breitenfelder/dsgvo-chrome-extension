---
titel: 'How-To: YouTube-Videos datenschutzkonform einbetten'
datum: 2026-11-24
tag: Basics
beschreibung: Ein eingebettetes YouTube-Video schickt Daten an Google, bevor jemand auf Play klickt. Mit einer Zwei-Klick-Lösung oder eigenem Hosting lässt sich das vermeiden.
bild: /img/blog/youtube-videos-datenschutzkonform-einbetten.jpg
bild_alt: Mann filmt mit einer professionellen Videokamera
bild_credit: Jakob Owens
bild_quelle: https://unsplash.com/photos/4WoyTPMYb_E
unsplash_id: 4WoyTPMYb_E
bild_original: https://images.unsplash.com/photo-1635360381874-edd74cbd57f3
entwurf: false
strukturiert: null
---

Ein Video macht eine Website lebendig. Der schnellste Weg ist der Einbettungscode von YouTube. Der hat aber einen Haken: Schon beim Laden der Seite verbindet sich der Browser mit Google-Servern, lädt Skripte und kann Daten im Browser speichern. Das passiert, bevor jemand das Video überhaupt startet.

## Hilft der erweiterte Datenschutzmodus?

YouTube bietet die Adresse `youtube-nocookie.com` an. Damit werden beim Laden weniger Cookies gesetzt. Die Verbindung zu Google bleibt aber bestehen, die IP-Adresse wird übertragen, und es werden trotzdem Daten im Browser gespeichert. Der Modus ist besser als nichts, ersetzt aber keine Einwilligung.

## Lösung 1: die Zwei-Klick-Lösung

Statt des Videos zeigst du zunächst ein Vorschaubild mit einem kurzen Hinweis: „Beim Abspielen werden Daten an YouTube übertragen.“ Erst nach dem Klick lädt das eigentliche Video.

Wichtig dabei:

- Das Vorschaubild liegt auf deinem eigenen Server und wird nicht von YouTube geladen.
- Der Hinweis nennt den Anbieter und verlinkt auf die Datenschutzerklärung.
- Viele Consent-Tools bieten diese Funktion als „Content Blocker“ an.

## Lösung 2: das Video selbst hosten

Kurze Videos kannst du einfach selbst hosten, mit dem HTML-Element `video`. Dann gibt es keine Verbindung zu Dritten und keine Einwilligung. Die Datei sollte gut komprimiert sein, etwa als MP4 mit H.264. Das Demo-Video auf der Startseite dieser Website funktioniert genau so.

Für lange Videos oder viele Aufrufe ist eigenes Hosting nicht immer praktisch. Dann ist die Zwei-Klick-Lösung der bessere Weg.

## Nicht nur YouTube

Dasselbe gilt für Vimeo, Google Maps, Instagram-Posts, X-Beiträge und andere eingebettete Inhalte. Alles, was von einem fremden Server in deine Seite geladen wird, überträgt Daten an diesen Anbieter.

## So prüfst du es

Der DSGVO-Scanner erkennt eingebettete Dienste wie YouTube, Vimeo und Google Maps und zeigt, ob sie schon vor der Einwilligung geladen werden.
