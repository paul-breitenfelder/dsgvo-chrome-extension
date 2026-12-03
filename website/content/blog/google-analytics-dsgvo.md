---
titel: Google Analytics und DSGVO — Was gilt 2026?
datum: 2026-11-20
tag: Analyse
beschreibung: Google Analytics ist nicht verboten, aber nur mit Einwilligung zulässig. Was das Data Privacy Framework ändert und welche Alternativen es gibt.
bild: /img/blog/google-analytics-dsgvo.jpg
bild_alt: Laptop mit Diagrammen einer Performance-Analyse auf dem Bildschirm
bild_credit: Luke Chesser
bild_quelle: https://unsplash.com/photos/JKUTrJ4vK00
unsplash_id: JKUTrJ4vK00
bild_original: https://images.unsplash.com/photo-1551288049-bebda4e38f71
entwurf: false
strukturiert: null
---

Google Analytics ist das verbreitetste Analyse-Tool. Ob man es datenschutzkonform nutzen kann, war lange umstritten. Heute ist die Lage klarer, aber nicht ganz entspannt.

## Ohne Einwilligung geht es nicht

Google Analytics setzt Cookies und liest Informationen im Browser aus. Dafür brauchst du nach § 25 TDDDG eine Einwilligung. Für die anschließende Verarbeitung der Daten gilt zusätzlich die DSGVO. Das Tool darf also erst laden, wenn jemand im Cookie-Banner zugestimmt hat. Das gilt genauso für den Google Tag Manager, wenn er Analytics nachlädt.

## Die Übermittlung in die USA

Google verarbeitet die Daten auch in den USA. Seit Juli 2023 gibt es dafür einen Angemessenheitsbeschluss der EU-Kommission, das EU-US Data Privacy Framework. Google LLC ist danach zertifiziert. Übermittlungen an zertifizierte Unternehmen sind damit ohne zusätzliche Garantien möglich.

Das Gericht der EU hat eine Klage gegen das Abkommen im September 2025 abgewiesen (Az. T-553/23). Der Kläger hat Rechtsmittel eingelegt, jetzt entscheidet der Europäische Gerichtshof. Die beiden Vorgänger, Safe Harbor und Privacy Shield, hat der EuGH gekippt. Ein Restrisiko bleibt also.

## Was du außerdem brauchst

- einen Vertrag zur Auftragsverarbeitung mit Google, den du in der Analytics-Verwaltung akzeptierst
- einen Abschnitt in der Datenschutzerklärung mit Zweck, Rechtsgrundlage, Speicherdauer und Hinweis auf die USA
- eine sinnvolle Speicherdauer, in GA4 lässt sie sich auf zwei Monate verkürzen
- eine Möglichkeit, die Einwilligung jederzeit zu widerrufen

## Datensparsame Alternativen

Wer nur wissen will, wie viele Besucher kommen und welche Seiten sie lesen, braucht kein Google Analytics. Tools wie Plausible, Umami oder Matomo in einer cookielosen Konfiguration kommen ohne Cookies aus und verarbeiten die Daten auf Servern in der EU oder auf deinem eigenen. Ob sie ganz ohne Einwilligung auskommen, hängt von der Konfiguration ab. Lies dazu die Hinweise des jeweiligen Anbieters.

## So prüfst du es

Der DSGVO-Scanner erkennt Google Analytics, den Tag Manager und viele andere Analyse-Tools. Er zeigt, ob sie vor der Einwilligung laden und ob sie Cookies setzen. Datensparsame Tools werden als solche gekennzeichnet.
