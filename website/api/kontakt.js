// Kontaktformular: nimmt das Formular per POST entgegen und schickt es per E-Mail weiter.
// Es wird nichts gespeichert und nichts protokolliert außer Fehlercodes ohne Inhalt.
//
// Umgebungsvariablen in Vercel (Settings → Environment Variables):
//   SMTP_HOST    smtp.ionos.de (Postfach kontakt@dsgvo-scanner.online)
//   SMTP_PORT    587 (STARTTLS) oder 465 (TLS); Standard 587
//   SMTP_USER    Benutzername beim Mailanbieter
//   SMTP_PASS    Passwort des IONOS-Postfachs (in Vercel als "Sensitive" anlegen)
//   KONTAKT_AN   Empfängeradresse; Standard SMTP_USER
//   KONTAKT_VON  Absenderadresse; Standard SMTP_USER (muss beim Anbieter erlaubt sein)
import nodemailer from 'nodemailer';

const LIMITS = { name: 100, email: 200, nachricht: 5000 };
const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i;

// Steuerzeichen entfernen, Zeilenumbrüche und Tabs in der Nachricht behalten
const clean = (v, multiline = false) => String(v ?? '')
  .replace(multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, '')
  .trim();

const readBody = async (req) => {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return Object.fromEntries(new URLSearchParams(req.body));
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 20000) throw new Error('zu groß');
  }
  return Object.fromEntries(new URLSearchParams(raw));
};

const redirect = (res, ziel) => {
  res.statusCode = 303;
  res.setHeader('Location', ziel);
  res.setHeader('Cache-Control', 'no-store');
  res.end();
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Allow', 'POST');
    return res.end();
  }

  // Nur Absendungen von dieser Website annehmen
  const origin = req.headers.origin;
  if (origin) {
    try { if (new URL(origin).host !== req.headers.host) return redirect(res, '/kontakt-fehler'); }
    catch { return redirect(res, '/kontakt-fehler'); }
  }

  let body;
  try { body = await readBody(req); } catch { return redirect(res, '/kontakt-fehler'); }

  // Honeypot: Bots füllen das unsichtbare Feld aus. Antwort wie bei Erfolg, damit sie nichts lernen.
  if (clean(body.website)) return redirect(res, '/kontakt-gesendet');

  const name = clean(body.name);
  const email = clean(body.email);
  const nachricht = clean(body.nachricht, true);
  const ok = name && name.length <= LIMITS.name
    && EMAIL.test(email) && email.length <= LIMITS.email
    && nachricht.length >= 10 && nachricht.length <= LIMITS.nachricht;
  if (!ok) return redirect(res, '/kontakt-fehler');

  const { SMTP_HOST, SMTP_PORT = '587', SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('Kontakt: SMTP nicht konfiguriert');
    return redirect(res, '/kontakt-fehler');
  }

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      requireTLS: Number(SMTP_PORT) !== 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transport.sendMail({
      from: { name: 'DSGVO-Scanner Kontaktformular', address: process.env.KONTAKT_VON || SMTP_USER },
      to: process.env.KONTAKT_AN || SMTP_USER,
      replyTo: { name, address: email },
      subject: `Kontaktanfrage von ${name}`,
      text: `Name: ${name}\nE-Mail: ${email}\n\n${nachricht}\n\n—\nGesendet über das Kontaktformular der Website.`,
    });
    return redirect(res, '/kontakt-gesendet');
  } catch (e) {
    // Nur den Fehlercode loggen, keine Inhalte und keine Adressen
    console.error('Kontakt: Versand fehlgeschlagen', e.code || e.responseCode || 'unbekannt');
    return redirect(res, '/kontakt-fehler');
  }
}
