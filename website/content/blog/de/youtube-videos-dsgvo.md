---
titel: YouTube-Videos datenschutzkonform einbetten
beschreibung: Zwei-Klick-Lösung, youtube-nocookie.com und Selbsthosten. Was davon wirklich hilft, wenn du YouTube-Videos auf deiner Website zeigen willst.
kategorie: Einbettungen
datum: 2026-11-27
dienste: [youtube]
bild_suche: video camera filming
bild: /img/blog/youtube-videos-dsgvo.jpg
bild_alt: Professionelle Videokamera mit Kompendium bei einer Videoproduktion
bild_credit: "Foto: Rob Pinney auf Unsplash"
bild_quelle: https://unsplash.com/photos/professional-video-camera-with-a-spinning-screen-display-fSPfE2KuHp4
bild_original: https://images.unsplash.com/photo-1777024667978-0867f07b4485
kurz: Ein eingebettetes YouTube-Video lädt schon beim Seitenaufruf Daten von Google. Der „erweiterte Datenschutzmodus“ reicht allein nicht. Zeige zuerst ein Vorschaubild und lade das Video erst nach einem Klick.
faq:
  - frage: Reicht youtube-nocookie.com?
    antwort: Nein. Auch im erweiterten Datenschutzmodus lädt der Player Dateien von Google-Servern und legt Daten im Browser ab. Er reduziert das Tracking, macht eine Einwilligung aber nicht überflüssig.
  - frage: Darf ich ein Vorschaubild von YouTube anzeigen?
    antwort: Lädst du es von img.youtube.com, geht schon dabei die IP-Adresse an Google. Speichere das Vorschaubild deshalb auf deinem eigenen Server.
  - frage: Ist ein einfacher Link auf YouTube unproblematisch?
    antwort: Ja. Ein normaler Link überträgt erst Daten, wenn jemand darauf klickt und YouTube selbst öffnet.
  - frage: Was ist mit Vimeo?
    antwort: Für Vimeo gilt dasselbe. Auch hier lädt der Player Dateien des Anbieters. Nutze eine Zwei-Klick-Lösung oder hoste das Video selbst.
---

## Was ist das Problem?

Ein YouTube-Video bindest du meist mit einem `<iframe>` ein. Der Browser lädt dann sofort den Player von Google. Google erhält dabei IP-Adresse, Browserdaten und die Seite, auf der das Video steht. Der Player speichert außerdem Daten im Browser.

Das Speichern auf dem Gerät erfordert nach § 25 TDDDG eine Einwilligung. Die Übermittlung an Google braucht zusätzlich eine Rechtsgrundlage nach der DSGVO. Beides fehlt, wenn das Video ohne Zutun des Besuchers lädt.

## So prüfst du deine Website

1. Gib die Adresse der Seite mit dem Video in den Scanner ein.
2. Erscheint „Eingebettete Inhalte geladen“ mit YouTube, lädt der Player vor jeder Einwilligung.
3. Liegt das Video auf einer Unterseite, prüfe genau diese Seite. Die Chrome-Erweiterung prüft sie direkt im Browser.

## So behebst du es

### Zwei-Klick-Lösung

Zeige an Stelle des Videos ein lokal gespeichertes Vorschaubild mit kurzem Hinweis: „Beim Abspielen werden Daten an YouTube (Google) übertragen.“ Erst nach dem Klick lädt der Player. Viele Consent-Tools bieten dafür einen „Content Blocker“. Für WordPress gibt es Plugins wie Borlabs Cookie oder Embed Privacy.

### Erweiterter Datenschutzmodus zusätzlich

Ersetze `youtube.com/embed` durch `youtube-nocookie.com/embed`. Das ersetzt nicht die Zwei-Klick-Lösung, reduziert aber das Tracking nach dem Klick.

### Selbst hosten

Für Imagefilme und kurze Clips ist das eigene Hosting oft die beste Lösung. Ein MP4 mit `<video>` und eigenem Vorschaubild lädt keine Drittanbieter. Komprimiere das Video vorher, damit die Seite schnell bleibt.
