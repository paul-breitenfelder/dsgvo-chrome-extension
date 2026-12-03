---
titel: Vimeo-Videos DSGVO-konform einbetten
beschreibung: Der Vimeo-Player lädt Dateien aus den USA und setzt Cookies. Was der Parameter dnt=1 bringt, wann du eine Zwei-Klick-Lösung brauchst und wann sich Selbsthosten lohnt.
kategorie: Einbettungen
datum: 2026-11-23
dienste: [vimeo]
bild_suche: video editing studio
bild: /img/blog/vimeo-dsgvo.jpg
bild_alt: Geschwungener 8-mm-Filmstreifen vor grauem Hintergrund
bild_credit: "Foto: Denise Jans auf Unsplash"
bild_quelle: https://unsplash.com/photos/photography-of-camera-reel-film-9lTUAlNB87M
bild_original: https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9
kurz: Ein eingebettetes Vimeo-Video überträgt schon beim Seitenaufruf Daten an Vimeo. Der Parameter dnt=1 reduziert das Tracking, verhindert aber nicht die Verbindung. Lade den Player erst nach einem Klick oder hoste das Video selbst.
faq:
  - frage: Reicht dnt=1 ohne Einwilligung?
    antwort: Nein. Mit dnt=1 verzichtet Vimeo auf Tracking-Cookies. Der Player lädt aber trotzdem von Vimeo-Servern und überträgt dabei die IP-Adresse. Für die sichere Lösung brauchst du zusätzlich eine Zwei-Klick-Lösung.
  - frage: Ich nutze ein kostenpflichtiges Vimeo-Konto. Ändert das etwas?
    antwort: Bezahlte Konten bieten mehr Einstellungen, etwa ohne Vimeo-Logo oder mit eingeschränkter Einbettung. Der Player lädt aber weiterhin von Vimeo. Am Grundproblem ändert das nichts.
  - frage: Ist Vimeo unter dem Data Privacy Framework zertifiziert?
    antwort: Prüfe den aktuellen Stand unter dataprivacyframework.gov. Eine Zertifizierung regelt nur die Übermittlung in die USA. Sie ersetzt keine Einwilligung für das Laden auf deiner Seite.
  - frage: Darf ich das Vorschaubild von Vimeo nutzen?
    antwort: Lädst du es direkt von Vimeo, geht schon dabei die IP-Adresse an den Anbieter. Speichere das Vorschaubild auf deinem eigenen Server.
---

## Was ist das Problem?

Vimeo gilt als die werbefreie Alternative zu YouTube. Viele Agenturen, Hochschulen und Unternehmen nutzen es für Imagefilme und Kurse. Werbefrei heißt aber nicht datenfrei.

Bettest du ein Video per `<iframe>` ein, lädt der Browser sofort den Player von `player.vimeo.com` und weitere Dateien von `vimeocdn.com`. Vimeo erhält dabei IP-Adresse, Browserdaten und die Seite, auf der das Video steht. Der Player setzt außerdem Cookies wie `vuid`, mit denen Vimeo Besucher wiedererkennt und Statistiken erstellt.

Das Speichern solcher Kennungen braucht nach § 25 TDDDG eine Einwilligung. Die Übermittlung an Vimeo braucht eine Rechtsgrundlage nach Art. 6 DSGVO. Vimeo ist ein US-Unternehmen. Für Übermittlungen in die USA gelten deshalb zusätzlich die Regeln der Art. 44 ff. DSGVO.

## So prüfst du deine Website

1. Gib die Adresse der Seite mit dem Video in den Online-Scanner ein.
2. Erscheint unter „Eingebettete Inhalte“ der Eintrag „Vimeo“, lädt der Player vor der Einwilligung.
3. Ein Cookie `vuid` zeigt, dass Vimeo auch Tracking-Cookies setzt.
4. Prüfe Kursseiten, Landingpages und Bereiche hinter einem Login. Dort sitzen oft viele Videos. Die Chrome-Erweiterung prüft auch Seiten, auf denen du eingeloggt bist.
5. Klick in der Zwei-Klick-Lösung noch nicht auf das Video und prüfe mit der Erweiterung. Taucht Vimeo schon auf, lädt der Player zu früh.

## So behebst du es

### Zwei-Klick-Lösung

Zeige an Stelle des Videos ein lokal gespeichertes Vorschaubild mit kurzem Hinweis: „Beim Abspielen werden Daten an Vimeo übertragen.“ Erst nach dem Klick lädt der Player. Viele Consent-Tools bieten dafür einen Content Blocker. Für WordPress gibt es Plugins, die eingebettete Videos automatisch so absichern.

### dnt=1 zusätzlich setzen

Hänge an die Adresse im `<iframe>` den Parameter `dnt=1` an:

```html
<iframe src="https://player.vimeo.com/video/123456789?dnt=1"
        title="Imagefilm" allow="fullscreen" loading="lazy"></iframe>
```

Damit verzichtet Vimeo auf Tracking-Cookies und Sitzungsdaten. Die Verbindung zu Vimeo-Servern bleibt aber bestehen. Deshalb ersetzt `dnt=1` die Zwei-Klick-Lösung nicht. Es reduziert nur, was nach dem Klick passiert.

### Selbst hosten

Für kurze Clips und Imagefilme ist das eigene Hosting oft die einfachste Lösung. Ein MP4 mit dem `<video>`-Element und eigenem Vorschaubild lädt keine Drittanbieter.

```html
<video controls preload="none" poster="/video/imagefilm.jpg">
  <source src="/video/imagefilm.mp4" type="video/mp4">
</video>
```

Mit `preload="none"` lädt der Browser das Video erst, wenn jemand auf Abspielen klickt. Komprimiere das Video vorher, damit die Seite schnell bleibt. Bei langen Videos und vielen Abrufen kann ein Hoster mit Rechenzentrum in der EU sinnvoll sein. Auch dafür brauchst du einen Auftragsverarbeitungsvertrag nach Art. 28 DSGVO.

### Sonderfall Hintergrundvideo

Viele Websites nutzen Vimeo für ein stummes Video im Kopfbereich, das automatisch startet. Hier passt keine Zwei-Klick-Lösung, denn das Video soll ja ohne Klick laufen. Eine Einwilligung ist dafür kaum praktikabel, weil das Video schon vor dem Banner sichtbar sein soll. Hoste solche Videos deshalb selbst. Sie sind meist kurz und lassen sich stark komprimieren. Ein Standbild als Ersatz für langsame Verbindungen ist ein guter Nebeneffekt.

### Datenschutzerklärung ergänzen

Nenne Vimeo in der Datenschutzerklärung nach Art. 13 DSGVO. Beschreibe Zweck, Rechtsgrundlage, die Zwei-Klick-Lösung und die mögliche Übermittlung in die USA.
