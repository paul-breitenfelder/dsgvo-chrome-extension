# Datenschutzerklärung – Chrome-Erweiterung „DSGVO-Scanner“

Stand: November 2026

## 1. Verantwortlicher

Paul Breitenfelder
Rudolf-Hell-Str. 3
69126 Heidelberg
Deutschland
E-Mail: j.paul.breitenfelder@icloud.com

## 2. Kurzfassung

Die Erweiterung arbeitet vollständig lokal in Ihrem Browser. Es werden keine Daten an den Entwickler oder an Server Dritter übermittelt. Es gibt kein Tracking, keine Analyse-Tools, keine Werbung und keine Benutzerkonten. Auch Schriftarten und Symbole sind in der Erweiterung enthalten und werden nicht nachgeladen.

## 3. Welche Daten die Erweiterung verarbeitet

Die Erweiterung wird nur aktiv, wenn Sie auf ihr Symbol klicken oder in der Erweiterung eine Funktion auslösen. Dann liest sie aus der gerade geöffneten Webseite:

- die Adresse und den Titel der Seite,
- die Adressen der von der Seite geladenen Ressourcen (Skripte, Schriftarten, Bilder, eingebettete Inhalte),
- Texte und Schaltflächen eines Cookie-Banners sowie Links zu Impressum und Datenschutzerklärung,
- den Aufbau von Formularen (Feldtypen und Feldnamen, **keine** eingegebenen Werte),
- die **Namen** der Cookies sowie die **Namen** der Einträge im lokalen Speicher (localStorage, sessionStorage) dieser Seite,
- die HTTP-Antwort-Header der Seite. Dazu ruft Ihr Browser die Seite einmal erneut ab, so wie bei einem normalen Neuladen.

Nur wenn Sie die **„Erweiterte Analyse“** nutzen und die Berechtigung erteilen, liest die Erweiterung zusätzlich alle Cookies der geprüften Domain und der erkannten Drittanbieter-Domains aus. Ausgewertet werden dabei Name, Domain, Pfad und Eigenschaften (z. B. HttpOnly, Secure). Cookie-Inhalte (Werte) werden weder ausgewertet noch gespeichert.

Alle diese Daten werden ausschließlich in Ihrem Browser verarbeitet, um den Prüfbericht zu erstellen. Wie lange das Ergebnis vorgehalten wird, steht in Abschnitt 4.

## 4. Speicherung

Die Erweiterung speichert dauerhaft keine Daten. Sie nutzt nur den Sitzungsspeicher der Erweiterung (`chrome.storage.session`). Dieser liegt im Arbeitsspeicher Ihres Browsers und wird beim Schließen des Browsers vollständig gelöscht. Dort wird Folgendes abgelegt:

- **Letztes Prüfergebnis je Tab:** Damit beim erneuten Öffnen der Erweiterung nicht noch einmal geprüft werden muss, wird das Ergebnis zwischengespeichert. Dazu gehören die Adresse der geprüften Seite, die Befunde, die erkannten Drittanbieter-Domains sowie Cookie-Namen und Speicher-Schlüssel (keine Cookie-Werte). Lädt die Seite neu oder öffnen Sie eine andere Seite im Tab, wird neu geprüft und das alte Ergebnis überschrieben.
- **Angeforderte Aktion:** Damit eine Funktion nach einer Berechtigungsabfrage fortgesetzt werden kann, wird kurz vermerkt, welche Aktion für welchen Tab und welche Domains angefordert wurde. Dieser Eintrag wird nach der Abfrage gelöscht.

Ein Prüfbericht wird nur gespeichert, wenn Sie ihn selbst exportieren („HTML-Bericht“, als Download auf Ihrem Gerät) oder kopieren („Kopieren“, in Ihre Zwischenablage).

## 5. Funktion „Erstbesuch simulieren“

Wenn Sie diese Funktion bestätigen, löscht die Erweiterung in Ihrem Browser die Cookies der geprüften Domain und der erkannten Drittanbieter-Domains sowie den lokalen Speicher der geprüften Seite und lädt die Seite neu. Dadurch werden Sie auf dieser Website gegebenenfalls abgemeldet. Die gelöschten Daten werden nicht übertragen oder gesichert.

## 6. Berechtigungen

| Berechtigung | Zweck |
|---|---|
| `activeTab` | Zugriff auf den aktuellen Tab, nur nach Klick auf das Erweiterungssymbol |
| `scripting` | Ausführen des Prüfskripts in der geprüften Seite |
| `cookies` | Auslesen der Cookie-Namen und -Eigenschaften sowie Löschen bei „Erstbesuch simulieren“ |
| `storage` | Zwischenspeichern des letzten Prüfergebnisses und einer angeforderten Aktion bis zum Schließen des Browsers (siehe Abschnitt 4) |
| Optionale Website-Berechtigungen | Werden nur bei „Erweiterte Analyse“ oder „Erstbesuch simulieren“ für die betroffenen Domains angefragt und erst nach Ihrer Zustimmung erteilt. Sie können sie jederzeit in den Erweiterungseinstellungen von Chrome widerrufen. |

## 7. Weitergabe an Dritte

Die Erweiterung gibt keine Daten an Dritte weiter und verkauft keine Daten.

- **Spenden über Ko-fi:** Ein Klick auf „Tool unterstützen“ lädt das Spendenformular des Zahlungsdienstes Ko-fi (Ko-fi Labs Limited, Vereinigtes Königreich) im Fenster der Erweiterung. Erst dann werden Daten an Ko-fi übertragen, zum Beispiel die IP-Adresse. Ko-fi kann dabei Cookies setzen. Es gilt die Datenschutzerklärung von Ko-fi: https://more.ko-fi.com/privacy
  Wenn Sie spenden, erhalte ich als Empfänger die Angaben, die Sie dabei machen (z. B. Anzeigename, E-Mail-Adresse, Nachricht und Betrag). Die Zahlung selbst wird über PayPal oder Stripe abgewickelt. Ich verwende diese Angaben nur zur Abwicklung und Dokumentation der Spende und bewahre sie so lange auf, wie es steuerrechtlich vorgeschrieben ist (Art. 6 Abs. 1 lit. b und c DSGVO).
- **Chrome Web Store:** Installation und Aktualisierung der Erweiterung erfolgen über den Chrome Web Store von Google. Dafür gilt die Datenschutzerklärung von Google: https://policies.google.com/privacy. Der Entwickler erhält von Google lediglich zusammengefasste Statistiken, etwa die Zahl der Installationen, und keine Daten über einzelne Nutzer.

## 8. Rechtsgrundlage

Die Prüfung findet auf Ihrem Gerät statt, auf Ihre Veranlassung und ohne dass der Entwickler Daten erhält. Soweit dabei personenbezogene Daten verarbeitet werden (etwa Adressen besuchter Seiten), dient dies allein der Bereitstellung der von Ihnen angeforderten Funktion (Art. 6 Abs. 1 lit. b DSGVO). Der Zugriff auf Informationen in Ihrem Browser ist für diese ausdrücklich gewünschte Funktion unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG).

## 9. Ihre Rechte

Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit sowie Widerspruch (Art. 15–21 DSGVO). Da der Entwickler keine Daten über Sie erhält, liegen ihm in der Regel keine Daten vor, über die Auskunft erteilt werden könnte. Bei Fragen wenden Sie sich an die oben genannte Adresse.

Sie haben außerdem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Zuständig für den Verantwortlichen ist:
Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg, Lautenschlagerstraße 20, 70173 Stuttgart.

## 10. Hinweis zu den Chrome-Web-Store-Richtlinien

Die Nutzung von Informationen durch diese Erweiterung entspricht der Chrome Web Store User Data Policy einschließlich der „Limited Use“-Anforderungen. Daten werden ausschließlich für die beschriebene Prüffunktion genutzt, nicht übertragen und nicht für Werbung, Profilbildung oder andere Zwecke verwendet.

*The use of information received by this extension adheres to the Chrome Web Store User Data Policy, including the Limited Use requirements.*

## 11. Änderungen

Diese Datenschutzerklärung wird angepasst, wenn sich die Funktionen der Erweiterung ändern. Es gilt die jeweils im Repository veröffentlichte Fassung.
