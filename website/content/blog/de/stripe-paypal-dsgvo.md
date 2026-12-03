---
titel: Stripe und PayPal DSGVO-konform einbinden
beschreibung: Zahlungsdienste laden ihre Skripte oft auf jeder Seite, nicht nur an der Kasse. Was erlaubt ist und wie du die Einbindung auf das Nötige beschränkst.
kategorie: Zahlung
datum: 2026-11-28
dienste: [stripe, paypal]
bild_suche: online payment card
kurz: Für die Zahlung selbst brauchst du keine Einwilligung, denn sie dient der Vertragserfüllung. Laden Stripe oder PayPal ihre Skripte aber schon auf der Startseite, geht das darüber hinaus. Binde die Skripte nur dort ein, wo bezahlt wird.
faq:
  - frage: Brauche ich für Stripe oder PayPal eine Einwilligung?
    antwort: Für die Abwicklung der Zahlung nicht. Wer bezahlen will, muss seine Daten an den Zahlungsdienst geben. Rechtsgrundlage ist die Vertragserfüllung nach Art. 6 Abs. 1 lit. b DSGVO. Für Skripte auf Seiten ohne Zahlung ist das schwerer zu begründen.
  - frage: Stripe empfiehlt, Stripe.js auf jeder Seite zu laden. Warum?
    antwort: Stripe nutzt die Daten aus dem Browser zur Betrugserkennung. Je mehr Seiten das Skript sieht, desto besser die Erkennung. Datenschutzrechtlich ist das eine Abwägung. Auf der Kassenseite reicht es für die Zahlung aus.
  - frage: Muss ich Stripe und PayPal in der Datenschutzerklärung nennen?
    antwort: Ja. Nenne beide Anbieter, den Zweck, die Rechtsgrundlage und welche Daten übermittelt werden. Weise bei US-Anbietern auch auf die Übermittlung in die USA hin.
  - frage: Ist PayPal ein europäisches Unternehmen?
    antwort: Für Kunden in Europa ist in der Regel PayPal (Europe) mit Sitz in Luxemburg zuständig. Die Konzernmutter sitzt in den USA. Für Stripe ist in Europa eine irische Gesellschaft Vertragspartner, die Konzernmutter sitzt ebenfalls in den USA.
---

## Was ist das Problem?

Online-Shops und Buchungsseiten nutzen fast immer einen Zahlungsdienst. Stripe und PayPal gehören zu den bekanntesten. Beide bieten Skripte an, die das Bezahlformular oder den PayPal-Button in deine Seite einbauen.

Das Problem ist selten die Zahlung selbst. Wer etwas kauft, muss seine Daten an den Zahlungsdienst geben, sonst klappt die Zahlung nicht. Das ist durch die Vertragserfüllung nach Art. 6 Abs. 1 lit. b DSGVO gedeckt.

Schwierig wird es, wenn die Skripte auf allen Seiten laden. Stripe empfiehlt das ausdrücklich, um Betrug besser zu erkennen. Dafür sammelt Stripe.js Daten über Gerät und Verhalten und setzt Cookies wie `__stripe_mid` und `__stripe_sid`. Auch das PayPal-SDK lädt oft im ganzen Shop, etwa für Hinweise zur Ratenzahlung auf Produktseiten.

Stripe und PayPal sind Teil von US-Konzernen. Für Kunden in Europa sind zwar europäische Gesellschaften zuständig. Daten können aber trotzdem in die USA gelangen. Auch darüber musst du informieren.

Wer nur deine Startseite liest, will aber nichts bezahlen. Für diese Besucher fehlt die Vertragserfüllung als Rechtsgrundlage. Für Cookies, die nicht unbedingt erforderlich sind, verlangt § 25 TDDDG eine Einwilligung.

## So prüfst du deine Website

1. Gib die Adresse deiner Startseite in den Online-Scanner ein.
2. Erscheint unter „Zahlungsdienste“ Stripe oder PayPal, laden die Skripte schon dort.
3. Prüfe danach eine Produktseite und eine Seite ohne Shop-Bezug, etwa das Impressum.
4. Mit der Chrome-Erweiterung prüfst du auch die Kasse. Dort ist der Zahlungsdienst erwartbar und in Ordnung.

Der Scanner bewertet Zahlungsdienste mit niedriger Dringlichkeit. Ein Eintrag ist also kein Alarmsignal. Er zeigt dir aber, wo die Skripte mehr laden als nötig.

## So behebst du es

### Skripte nur an der Kasse laden

Binde Stripe.js und das PayPal-SDK nur auf den Seiten ein, auf denen wirklich bezahlt wird. Das sind meist Warenkorb, Kasse und Bestellbestätigung.

- **WooCommerce:** Viele Zahlungs-Plugins haben eine Option, Skripte nur auf Warenkorb und Kasse zu laden. Prüfe die Einstellungen von Stripe- und PayPal-Plugin.
- **Shopify und andere Shopsysteme:** Hier steuert der Anbieter die Einbindung. Prüfe mit dem Scanner, ob die Skripte auf normalen Seiten laden.
- **Eigene Entwicklung:** Lade das Skript erst, wenn der Besucher die Zahlungsseite öffnet.

### Hinweise zur Ratenzahlung prüfen

PayPal und andere Anbieter werben gerne mit Hinweisen wie „Später bezahlen“ auf Produktseiten. Diese Hinweise laden das SDK auf jeder Produktseite. Schalte sie ab oder lade sie erst nach Einwilligung.

### Externe Zahlungsseite als Alternative

Stripe Checkout und PayPal bieten auch eine gehostete Zahlungsseite an. Der Besucher wird dann zum Bezahlen auf die Seite des Anbieters weitergeleitet. Auf deiner Website lädt dafür kein Skript. Das ist die datensparsamste Variante.

### Datenschutzerklärung ergänzen

Nenne beide Zahlungsdienste in deiner Datenschutzerklärung. Beschreibe, welche Daten bei der Zahlung übertragen werden und auf welcher Rechtsgrundlage. Prüfe danach mit dem Scanner, ob Startseite und Blog frei von Zahlungsskripten sind.
