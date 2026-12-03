---
titel: HTTPS und Sicherheits-Header — das technische Fundament für datenschutzkonforme Websites
datum: 2026-12-01
tag: Basics
beschreibung: Verschlüsselung ist Pflicht, Sicherheits-Header sind Stand der Technik. Welche Header sinnvoll sind und was sie bewirken.
bild: /img/blog/https-und-sicherheits-header.jpg
bild_alt: Vorhängeschloss auf einer Computertastatur
bild_credit: Sasun Bughdaryan
bild_quelle: https://unsplash.com/photos/QP7RBa5r8HM
unsplash_id: QP7RBa5r8HM
bild_original: https://images.unsplash.com/photo-1774898989484-0b9becf69efb
entwurf: false
strukturiert: null
---

Datenschutz beginnt bei der Technik. Art. 32 DSGVO verlangt geeignete technische Maßnahmen, um Daten zu schützen, und zwar nach dem Stand der Technik. Für Websites heißt das vor allem: Verschlüsselung und ein paar gut gewählte Einstellungen auf dem Server.

## HTTPS ist Pflicht

Ohne HTTPS gehen alle Daten im Klartext durchs Netz. Formulareingaben, Cookies und die aufgerufenen Seiten können mitgelesen oder verändert werden. Ein TLS-Zertifikat gibt es heute kostenlos, etwa über Let’s Encrypt. Die meisten Hoster richten es mit einem Klick ein.

Danach sollte jede Anfrage per HTTP mit einer dauerhaften Weiterleitung (301) auf HTTPS umgeleitet werden. Lädt eine HTTPS-Seite einzelne Bilder oder Skripte noch über HTTP, spricht man von Mixed Content. Browser blockieren das teilweise, sicher ist es nicht.

## Sinnvolle Sicherheits-Header

Header sind kleine Anweisungen, die der Server mit jeder Seite mitschickt. Sie kosten nichts und schließen typische Lücken.

- **Strict-Transport-Security (HSTS)** sagt dem Browser, dass er die Seite künftig nur noch per HTTPS aufrufen soll.
- **Referrer-Policy** legt fest, wie viel von der aufgerufenen Adresse an andere Websites weitergegeben wird. `strict-origin-when-cross-origin` gibt an fremde Seiten nur die Domain weiter, nicht den vollständigen Pfad.
- **Content-Security-Policy** bestimmt, von welchen Quellen Skripte, Bilder und Schriften geladen werden dürfen. Sie verhindert ganze Klassen von Angriffen und zeigt nebenbei, welche Drittanbieter überhaupt eingebunden sind.
- **X-Content-Type-Options: nosniff** verhindert, dass der Browser Dateitypen errät.
- **Permissions-Policy** schaltet Funktionen wie Kamera, Mikrofon oder Standort ab, die die Seite nicht braucht.

## Weniger verraten

Der Header `X-Powered-By` verrät oft die eingesetzte Software samt Version, etwa „PHP/8.1“. Das hilft Angreifern bei der Suche nach bekannten Lücken. Er lässt sich in der Serverkonfiguration abschalten.

## Kein Grund zur Panik

Ein fehlender Header ist für sich allein kein Datenschutzverstoß. Die Header gehören aber zum Stand der Technik, den Art. 32 DSGVO verlangt. Sie sind schnell eingerichtet und machen deine Website messbar sicherer.

## So prüfst du es

Der DSGVO-Scanner prüft HTTPS und Mixed Content und wertet unter anderem Referrer-Policy, HSTS und X-Powered-By aus.
