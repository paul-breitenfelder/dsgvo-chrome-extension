// Bewertet die Rohdaten des Seitenskripts und erzeugt Befunde.
import { DB } from './rules.js';

export const SEVERITY = {
  critical: { label: 'Kritisch', weight: 15, order: 0 },
  warning:  { label: 'Warnung',  weight: 6,  order: 1 },
  info:     { label: 'Hinweis',  weight: 0,  order: 2 },
  ok:       { label: 'OK',       weight: 0,  order: 3 },
};

export const CONSENT_STATE = {
  pending: {
    label: 'Noch keine Einwilligung vorhanden',
    text: 'Der Einwilligungsbanner ist sichtbar. Alles, was jetzt schon geladen ist, wurde ohne Einwilligung geladen.',
  },
  stored: {
    label: 'Entscheidung bereits gespeichert',
    text: 'Es ist bereits eine Einwilligungsentscheidung gespeichert. Ob Dienste auch ohne Zustimmung laden, zeigt nur ein Scan im Erstbesuch-Zustand („Erstbesuch simulieren“ oder Inkognito-Fenster).',
  },
  unknown: {
    label: 'Status unklar',
    text: 'Ein Consent-Tool ist eingebunden, aber weder ein offener Banner noch eine gespeicherte Entscheidung wurden erkannt.',
  },
  none: {
    label: 'Kein Consent-Tool erkannt',
    text: 'Es wurde kein Einwilligungsbanner bzw. keine Consent-Management-Plattform gefunden.',
  },
};

const COOKIE_RULES = DB.cookies.map((c) => ({ ...c, re: new RegExp('^(?:' + c.pattern + ')$') }));
const CONSENT_KEYS = DB.consentStorageKeys.map((p) => new RegExp(p, 'i'));
const SERVICE_BY_ID = Object.fromEntries(DB.services.map((s) => [s.id, s]));
const strip = (d) => String(d || '').replace(/^\./, '').toLowerCase();

export function classifyCookie(name, domain) {
  const d = strip(domain);
  return COOKIE_RULES.find((r) => {
    if (!r.re.test(name)) return false;
    if (!r.domains) return true;
    return r.domains.some((x) => d === x || d.endsWith('.' + x));
  }) || null;
}

const svcLine = (s) => {
  const parts = [s.name];
  if (s.country) parts.push(`(${s.country})`);
  if (s.hosts && s.hosts.length) parts.push('– ' + s.hosts.slice(0, 3).join(', ') + (s.hosts.length > 3 ? ' …' : ''));
  return parts.join(' ');
};
const isThirdCountry = (c) => /USA|China|Russland|Israel|UK|Global/i.test(c || '');

export function analyze(raw, browserCookies = null) {
  const findings = [];
  const add = (f) => findings.push(f);

  // ------------------------------------------------------------ Cookies zusammenführen
  const cookieMap = new Map();
  if (browserCookies) {
    browserCookies.forEach((c) => cookieMap.set(c.name + '|' + strip(c.domain) + '|' + c.path, { ...c, domain: strip(c.domain), source: 'browser' }));
  }
  const knownNames = new Set(Array.from(cookieMap.values()).map((c) => c.name));
  (raw.cookies || []).forEach((name) => {
    if (!knownNames.has(name)) cookieMap.set(name + '|' + raw.host, { name, domain: raw.host, source: 'document.cookie' });
  });
  const cookies = Array.from(cookieMap.values()).map((c) => {
    const rule = classifyCookie(c.name, c.domain);
    return { ...c, category: rule ? rule.category : 'unknown', service: rule ? rule.service : null };
  }).sort((a, b) => a.domain.localeCompare(b.domain) || a.name.localeCompare(b.name));

  // ------------------------------------------------------------ Einwilligungsstatus
  const consentArtifacts = [
    ...cookies.filter((c) => c.category === 'consent').map((c) => `Cookie „${c.name}“ (${c.service})`),
    ...((raw.storage && raw.storage.local) || []).filter((k) => CONSENT_KEYS.some((re) => re.test(k))).map((k) => `localStorage „${k}“`),
  ];
  const hasCmp = raw.cmps.length > 0 || raw.tcf;
  let consentState;
  if (raw.banner.visible) consentState = 'pending';
  else if (consentArtifacts.length) consentState = 'stored';
  else if (hasCmp) consentState = 'unknown';
  else consentState = 'none';

  const sevFor = (tier) => {
    if (consentState === 'stored') return 'info';
    if (consentState === 'unknown') return 'warning';
    return tier === 'high' ? 'critical' : 'warning';
  };
  const stateSuffix = consentState === 'stored'
    ? ' Hinweis: Eine Einwilligungsentscheidung ist bereits gespeichert – bitte im Erstbesuch-Zustand gegenprüfen.'
    : consentState === 'pending' ? ' Der Einwilligungsbanner ist noch offen, die Dienste laden also bereits vor einer Entscheidung.' : '';

  // ------------------------------------------------------------ Dienste
  const services = raw.services.map((s) => ({ ...SERVICE_BY_ID[s.id], ...s })).filter((s) => s.name);
  const loaded = services.filter((s) => !s.inlineOnly);
  const inlineOnly = services.filter((s) => s.inlineOnly);

  // Cookieloser Betrieb: Dienst lädt, setzt aber keine zugehörigen Cookies / Speichereinträge
  const lsKeys = (raw.storage && raw.storage.local) || [];
  const trackingTraces = (s) => {
    const names = new Set(s.cookieServices || []);
    return [
      ...cookies.filter((c) => names.has(c.service)).map((c) => c.name),
      ...lsKeys.filter((k) => (s.storage || []).some((p) => new RegExp(p).test(k))),
    ];
  };
  const cookieless = loaded.filter((s) => s.consent && s.cookieless && trackingTraces(s).length === 0);
  const cookielessIds = new Set(cookieless.map((s) => s.id));

  // ------------------------------------------------------------ Grundlagen
  if (!raw.isHttps) {
    add({ sev: 'critical', group: 'Grundlagen', title: 'Keine HTTPS-Verschlüsselung',
      text: 'Die Seite wird unverschlüsselt übertragen. Eingaben, Cookies und Metadaten können mitgelesen oder manipuliert werden.',
      fix: 'TLS-Zertifikat einrichten (z. B. Let’s Encrypt) und HTTP per 301 auf HTTPS umleiten.',
      law: 'Art. 5 Abs. 1 lit. f, Art. 32 DSGVO' });
  } else {
    add({ sev: 'ok', group: 'Grundlagen', title: 'HTTPS ist aktiv' });
    const mixed = raw.resources.filter((r) => r.protocol === 'http:');
    if (mixed.length) {
      add({ sev: 'warning', group: 'Grundlagen', title: `Unverschlüsselte Ressourcen (Mixed Content): ${mixed.length}`,
        text: 'Trotz HTTPS werden einzelne Inhalte per HTTP geladen.',
        fix: 'Alle Ressourcen-URLs auf https:// umstellen.',
        law: 'Art. 32 DSGVO', items: mixed.slice(0, 20).map((r) => r.url) });
    }
  }

  if (raw.legal.impressum) {
    add({ sev: 'ok', group: 'Pflichtangaben', title: 'Impressum verlinkt', items: [`„${raw.legal.impressum.text}“ → ${raw.legal.impressum.href}`] });
  } else {
    add({ sev: 'critical', group: 'Pflichtangaben', title: 'Kein Impressum-Link gefunden',
      text: 'Auf der Seite wurde kein Link mit dem Text „Impressum“ gefunden. Geschäftsmäßige Websites brauchen ein leicht erkennbares, unmittelbar erreichbares Impressum.',
      fix: 'Impressum auf jeder Unterseite verlinken (üblich: Footer).',
      law: '§ 5 DDG (früher § 5 TMG)' });
  }
  if (raw.legal.datenschutz) {
    add({ sev: 'ok', group: 'Pflichtangaben', title: 'Datenschutzerklärung verlinkt', items: [`„${raw.legal.datenschutz.text}“ → ${raw.legal.datenschutz.href}`] });
  } else {
    add({ sev: 'critical', group: 'Pflichtangaben', title: 'Kein Datenschutz-Link gefunden',
      text: 'Auf der Seite wurde kein Link mit dem Text „Datenschutz…“ (z. B. „Datenschutzerklärung“) gefunden.',
      fix: 'Datenschutzerklärung auf jeder Unterseite verlinken und alle eingesetzten Dienste darin aufführen.',
      law: 'Art. 12, 13 DSGVO' });
  }

  // ------------------------------------------------------------ Einwilligung
  // Cookielose EU-Dienste gelten nicht als einwilligungspflichtig, cookielose Drittland-Dienste schon
  const needsConsent = loaded.filter((s) => s.consent && !(cookielessIds.has(s.id) && !isThirdCountry(s.country)));
  if (raw.cmps.length || raw.tcf) {
    const names = raw.cmps.map((c) => `${c.name} (${c.via.join(', ')})`);
    if (raw.tcf) names.push('IAB-TCF-Schnittstelle (__tcfapi)');
    add({ sev: 'ok', group: 'Einwilligung', title: 'Consent-Management erkannt', items: names });
  } else if (raw.banner.visible) {
    add({ sev: 'info', group: 'Einwilligung', title: 'Cookie-Banner erkannt (Anbieter unbekannt)',
      text: 'Es ist ein Banner sichtbar, das zu keiner bekannten Consent-Plattform gehört. Prüfe, ob er Skripte tatsächlich blockiert und Einwilligungen dokumentiert.' });
  } else if (needsConsent.length) {
    add({ sev: 'critical', group: 'Einwilligung', title: 'Kein Einwilligungsbanner trotz einwilligungspflichtiger Dienste',
      text: `Es laden ${needsConsent.length} Dienst(e), die in der Regel eine Einwilligung erfordern, aber es wurde kein Consent-Tool gefunden.`,
      fix: 'Consent-Management-Plattform einsetzen (z. B. Borlabs, Usercentrics, Cookiebot, CCM19, Real Cookie Banner) und Dienste erst nach Einwilligung laden.',
      law: '§ 25 Abs. 1 TDDDG, Art. 6 Abs. 1 lit. a, Art. 7 DSGVO',
      items: needsConsent.map(svcLine) });
  } else {
    add({ sev: 'ok', group: 'Einwilligung', title: 'Kein Banner nötig (nach diesem Scan)',
      text: 'Es wurde kein Consent-Tool gefunden, aber auch kein einwilligungspflichtiger Dienst. Das kann sich auf Unterseiten ändern.' });
  }

  if (raw.banner.visible) {
    if (raw.banner.hasReject) {
      add({ sev: 'ok', group: 'Einwilligung', title: 'Ablehnen ist auf der ersten Ebene möglich', items: raw.banner.buttons });
    } else {
      add({ sev: 'warning', group: 'Einwilligung', title: 'Kein „Ablehnen“-Button auf der ersten Ebene',
        text: 'Im sichtbaren Banner wurde nur eine Zustimm-Option gefunden. Ablehnen muss genauso einfach sein wie Zustimmen.',
        fix: 'Gleichwertigen Button „Ablehnen“ bzw. „Nur notwendige“ direkt neben „Akzeptieren“ platzieren – gleiche Größe, gleiche Gestaltung.',
        law: 'Art. 4 Nr. 11, Art. 7 DSGVO; § 25 TDDDG; DSK-Orientierungshilfe Digitale Dienste',
        items: raw.banner.buttons.length ? raw.banner.buttons.map((b) => `Button: ${b}`) : undefined });
    }
  }

  if (raw.blocked.scripts + raw.blocked.iframes > 0) {
    add({ sev: 'ok', group: 'Einwilligung', title: 'Vorab blockierte Inhalte gefunden',
      text: `${raw.blocked.scripts} Skript(e) und ${raw.blocked.iframes} Einbettung(en) warten auf Einwilligung. Das spricht für funktionierendes Consent-Blocking.` });
  }

  // ------------------------------------------------------------ Drittanbieter-Dienste
  const gfonts = loaded.find((s) => s.id === 'googlefonts');
  if (gfonts) {
    add({ sev: consentState === 'stored' ? 'warning' : 'critical', group: 'Drittanbieter', title: 'Google Fonts werden extern geladen',
      text: 'Beim Laden wird die IP-Adresse der Besucher an Google übertragen. Das LG München I hat dafür Schadensersatz zugesprochen; daraufhin folgte eine Abmahnwelle.' + stateSuffix,
      fix: 'Schriften lokal hosten (z. B. mit google-webfonts-helper oder einem Plugin wie „OMGF“) und alle Verweise auf fonts.googleapis.com / fonts.gstatic.com entfernen, auch Preconnects.',
      law: 'Art. 6 Abs. 1 DSGVO; LG München I, Urt. v. 20.01.2022 – 3 O 17493/20',
      items: gfonts.hits });
  }

  const groups = {};
  for (const s of loaded) {
    if (s.id === 'googlefonts' || cookielessIds.has(s.id)) continue;
    (groups[s.category] = groups[s.category] || []).push(s);
  }
  const order = ['analytics', 'marketing', 'social', 'tagmanager', 'embed', 'chat', 'captcha', 'fonts', 'monitoring', 'other', 'cdn', 'payment'];
  for (const cat of order) {
    const list = groups[cat];
    if (!list) continue;
    const meta = DB.categories[cat];
    const consentList = list.filter((s) => s.consent);
    const freeList = list.filter((s) => !s.consent);
    const thirdCountry = list.filter((s) => isThirdCountry(s.country));
    const tcNote = thirdCountry.length
      ? ` Datenübermittlung in Drittländer (${Array.from(new Set(thirdCountry.map((s) => s.country))).join(', ')}): Grundlage prüfen, z. B. EU-US Data Privacy Framework.`
      : '';

    if (meta.tier === 'cdn') {
      add({ sev: 'warning', group: 'Drittanbieter', title: `${meta.label}: ${list.length}`,
        text: 'Beim Abruf wird die IP-Adresse an den CDN-Betreiber übertragen. Ob ein berechtigtes Interesse ausreicht, ist umstritten.' + tcNote,
        fix: 'Bibliotheken, Icons und Skripte lokal ausliefern.',
        law: 'Art. 6 Abs. 1 lit. f, Art. 44 ff. DSGVO', items: list.map(svcLine) });
      continue;
    }
    if (meta.tier === 'low') {
      add({ sev: 'info', group: 'Drittanbieter', title: `${meta.label}: ${list.map((s) => s.name).join(', ')}`,
        text: 'Für die Vertragsabwicklung meist erforderlich. In der Datenschutzerklärung aufführen; idealerweise erst auf der Bezahlseite laden.' + tcNote,
        law: 'Art. 6 Abs. 1 lit. b DSGVO', items: list.map(svcLine) });
      continue;
    }
    if (consentList.length) {
      const sev = sevFor(meta.tier);
      const fixes = {
        embed: 'Zwei-Klick-Lösung bzw. Consent-Platzhalter nutzen: Inhalt erst nach Klick bzw. Einwilligung laden.',
        captcha: 'Datensparsame Alternative prüfen (z. B. Friendly Captcha, Honeypot) oder erst nach Einwilligung laden.',
        tagmanager: 'Tag-Manager erst nach Einwilligung laden oder serverseitig/Consent-Mode-konform konfigurieren.',
        chat: 'Chat-Widget erst nach Klick bzw. Einwilligung laden.',
      };
      add({ sev, group: 'Drittanbieter', title: `${meta.label}: ${consentList.length} Dienst(e) geladen`,
        text: 'Diese Dienste setzen Cookies bzw. greifen auf das Endgerät zu oder übertragen personenbezogene Daten und benötigen in der Regel eine vorherige Einwilligung.' + stateSuffix + tcNote,
        fix: fixes[cat] || 'Dienst über die Consent-Plattform blockieren und erst nach aktiver Einwilligung laden.',
        law: '§ 25 Abs. 1 TDDDG, Art. 6 Abs. 1 lit. a DSGVO' + (thirdCountry.length ? ', Art. 44 ff. DSGVO' : ''),
        items: consentList.map(svcLine) });
    }
    if (freeList.length) {
      add({ sev: 'info', group: 'Drittanbieter', title: `${meta.label} (datensparsam): ${freeList.map((s) => s.name).join(', ')}`,
        text: 'Gilt meist als ohne Einwilligung zulässig, wenn keine Cookies gesetzt und keine Profile gebildet werden. Trotzdem in der Datenschutzerklärung aufführen.' + tcNote,
        law: 'Art. 6 Abs. 1 lit. f, Art. 13 DSGVO', items: freeList.map(svcLine) });
    }
  }

  if (cookieless.length) {
    const eu = cookieless.filter((s) => !isThirdCountry(s.country));
    const tc = cookieless.filter((s) => isThirdCountry(s.country));
    if (eu.length) {
      add({ sev: 'info', group: 'Drittanbieter', title: `Cookielose Analyse: ${eu.map((s) => s.name).join(', ')}`,
        text: 'Der Dienst lädt, setzt aber weder Cookies noch Einträge im Browser-Speicher'
          + (raw.matomoNoCookies ? ' (Cookies sind im Tracking-Code deaktiviert)' : '')
          + '. Cookieloses Tracking ist ohne Einwilligung vertretbar, wenn keine Profile oder Fingerprints gebildet werden, IP-Adressen gekürzt werden und die Daten auf eigenen bzw. EU-Servern mit Auftragsverarbeitungsvertrag liegen.',
        fix: 'Konfiguration prüfen (IP-Kürzung, keine User-ID, kein Fingerprinting) und den Dienst samt Widerspruchsmöglichkeit in der Datenschutzerklärung aufführen.',
        law: 'Art. 6 Abs. 1 lit. f, Art. 21 DSGVO; § 25 TDDDG',
        items: eu.map(svcLine) });
    }
    if (tc.length) {
      const ga = tc.some((s) => s.id === 'ga');
      add({ sev: 'warning', group: 'Drittanbieter', title: `Cookielos, aber Übermittlung in Drittland: ${tc.map((s) => s.name).join(', ')}`,
        text: 'Es wurden keine Cookies oder Speichereinträge dieses Dienstes gefunden'
          + (ga && raw.consentMode ? ' – Google Consent Mode ist aktiv und sendet vor der Einwilligung cookielose Pings' : '')
          + '. Dabei gehen trotzdem IP-Adresse und Geräteinformationen an einen Anbieter außerhalb der EU. Aufsichtsbehörden sehen das ohne Einwilligung kritisch.',
        fix: ga ? 'Google Analytics erst nach Einwilligung laden (Consent Mode „Basic“ statt „Advanced“) oder auf ein EU-Tool wechseln.' : 'Dienst erst nach Einwilligung laden oder auf ein EU-Tool wechseln.',
        law: 'Art. 6 Abs. 1, Art. 44 ff. DSGVO; § 25 TDDDG',
        items: tc.map(svcLine) });
    }
  }

  if (inlineOnly.length) {
    add({ sev: 'info', group: 'Drittanbieter', title: 'Tracking-Code im Quelltext, aber nicht geladen',
      text: 'Der Code ist eingebunden, eine Netzwerkanfrage wurde (noch) nicht erkannt – meist blockiert durch das Consent-Tool. Nach Zustimmung erneut scannen, um das Verhalten zu prüfen.',
      items: inlineOnly.map((s) => s.name) });
  }

  // Unbekannte Drittanbieter
  const knownHosts = new Set(services.flatMap((s) => s.hosts || []));
  const cmpPatterns = DB.cmps.flatMap((c) => c.patterns || []);
  const thirdParty = new Map();
  for (const r of raw.resources.filter((x) => x.thirdParty)) {
    const e = thirdParty.get(r.host) || { host: r.host, base: r.base, count: 0, types: new Set(), label: null, kind: 'unknown' };
    e.count++;
    r.types.forEach((t) => e.types.add(t));
    thirdParty.set(r.host, e);
  }
  for (const e of thirdParty.values()) {
    const svc = services.find((s) => (s.hosts || []).includes(e.host));
    if (svc) { e.label = svc.name; e.kind = svc.category; continue; }
    if (cmpPatterns.some((p) => e.host.includes(p) || p.includes(e.base))) { e.label = 'Consent-Tool'; e.kind = 'cmp'; }
  }
  const tpList = Array.from(thirdParty.values()).map((e) => ({ ...e, types: Array.from(e.types) }))
    .sort((a, b) => (a.kind === 'unknown') - (b.kind === 'unknown') || b.count - a.count);
  const unknownTp = tpList.filter((e) => e.kind === 'unknown' && !knownHosts.has(e.host));
  if (unknownTp.length) {
    add({ sev: 'info', group: 'Drittanbieter', title: `Weitere Drittanbieter-Verbindungen: ${unknownTp.length}`,
      text: 'Diese Domains sind keinem bekannten Dienst zugeordnet. Prüfen, wer dahintersteckt, ob personenbezogene Daten fließen und ob die Dienste in der Datenschutzerklärung stehen.',
      items: unknownTp.slice(0, 30).map((e) => `${e.host} (${e.count}× ${e.types.join('/')})`) });
  }
  if (!loaded.length && !unknownTp.length) {
    add({ sev: 'ok', group: 'Drittanbieter', title: 'Keine Drittanbieter-Verbindungen erkannt' });
  }

  // ------------------------------------------------------------ Cookies
  const tracking = cookies.filter((c) => c.category === 'analytics' || c.category === 'marketing');
  if (tracking.length) {
    add({ sev: sevFor('high'), group: 'Cookies', title: `Tracking-/Marketing-Cookies gesetzt: ${tracking.length}`,
      text: 'Diese Cookies dienen der Analyse oder Werbung und dürfen erst nach Einwilligung gesetzt werden.' + stateSuffix,
      fix: 'Zugehörige Dienste über die Consent-Plattform blockieren.',
      law: '§ 25 Abs. 1 TDDDG',
      items: tracking.map((c) => `${c.name} – ${c.service} (${c.domain})`) });
  }
  const unknownCookies = cookies.filter((c) => c.category === 'unknown');
  if (unknownCookies.length) {
    add({ sev: 'info', group: 'Cookies', title: `Nicht zugeordnete Cookies: ${unknownCookies.length}`,
      text: 'Zweck dieser Cookies unbekannt. Prüfen, ob sie technisch notwendig sind (§ 25 Abs. 2 TDDDG), und in der Datenschutzerklärung bzw. im Consent-Tool dokumentieren.',
      items: unknownCookies.slice(0, 40).map((c) => `${c.name} (${c.domain})`) });
  }
  if (!tracking.length) {
    add({ sev: 'ok', group: 'Cookies', title: 'Keine bekannten Tracking-Cookies gefunden' });
  }
  if (!browserCookies) {
    add({ sev: 'info', group: 'Cookies', title: 'Cookie-Prüfung nur eingeschränkt',
      text: 'Ohne zusätzliche Berechtigung sind nur per JavaScript lesbare Cookies der Hauptdomain sichtbar. HttpOnly- und Drittanbieter-Cookies fehlen.',
      fix: '„Erweiterte Analyse“ starten, um alle Cookies auszulesen.' });
  }

  // ------------------------------------------------------------ Formulare
  // Auf HTTP-Seiten ist das bereits durch „Keine HTTPS-Verschlüsselung“ abgedeckt
  const insecureForms = raw.isHttps ? raw.forms.filter((f) => f.insecure) : [];
  if (insecureForms.length) {
    add({ sev: 'critical', group: 'Formulare', title: 'Formular sendet unverschlüsselt (HTTP)',
      text: 'Formulardaten werden ohne Verschlüsselung übertragen.',
      fix: 'Formular-Ziel auf HTTPS umstellen.', law: 'Art. 32 DSGVO', items: insecureForms.map((f) => f.action) });
  }
  const tpForms = raw.forms.filter((f) => f.thirdParty && !f.insecure);
  if (tpForms.length) {
    add({ sev: 'warning', group: 'Formulare', title: 'Formulardaten gehen an Drittanbieter',
      text: 'Mindestens ein Formular sendet direkt an eine fremde Domain. Dafür braucht es in der Regel einen Auftragsverarbeitungsvertrag und einen Hinweis in der Datenschutzerklärung.',
      law: 'Art. 28, Art. 13 DSGVO', items: Array.from(new Set(tpForms.map((f) => f.actionHost))) });
  }
  const dataForms = raw.forms.filter((f) => f.hasEmail || f.hasTextarea || f.fieldCount >= 3);
  const noHint = dataForms.filter((f) => !f.hasPrivacyHint && !f.hasPassword);
  if (noHint.length) {
    add({ sev: 'info', group: 'Formulare', title: `Formular ohne Datenschutzhinweis: ${noHint.length}`,
      text: 'Bei Kontakt- oder Buchungsformularen sollte direkt am Formular auf die Datenschutzerklärung verwiesen werden. Eine Einwilligungs-Checkbox ist meist nicht nötig, ein Hinweis aber empfehlenswert.',
      fix: 'Kurzen Hinweistext mit Link zur Datenschutzerklärung über dem Absenden-Button ergänzen. Bei Gesundheitsdaten (z. B. Praxis-Formulare) Art. 9 DSGVO beachten.',
      law: 'Art. 13 DSGVO' });
  } else if (dataForms.length) {
    add({ sev: 'ok', group: 'Formulare', title: 'Formulare verweisen auf den Datenschutz' });
  }

  // ------------------------------------------------------------ Header
  const h = raw.headers || {};
  if (!h.error) {
    const policy = String(h.referrerPolicy || raw.metaReferrer || '').toLowerCase();
    if (/unsafe-url|no-referrer-when-downgrade/.test(policy)) {
      add({ sev: 'warning', group: 'Sicherheit', title: `Schwache Referrer-Policy („${policy}“)`,
        text: 'Vollständige URLs, ggf. mit Parametern, werden an Drittanbieter weitergegeben.',
        fix: 'Referrer-Policy: strict-origin-when-cross-origin (oder strenger) setzen.', law: 'Art. 25 DSGVO' });
    }
    if (raw.isHttps && !h.hsts) {
      add({ sev: 'info', group: 'Sicherheit', title: 'Kein HSTS-Header',
        text: 'Ohne Strict-Transport-Security kann der erste Aufruf auf HTTP herabgestuft werden.',
        fix: 'Header „Strict-Transport-Security: max-age=31536000; includeSubDomains“ setzen.', law: 'Art. 32 DSGVO' });
    }
    if (h.poweredBy) {
      add({ sev: 'info', group: 'Sicherheit', title: `Server verrät Technik („X-Powered-By: ${h.poweredBy}“)`,
        text: 'Versionsangaben erleichtern gezielte Angriffe.', fix: 'Header entfernen.' });
    }
  }

  if (raw.timingCount >= 250) {
    add({ sev: 'info', group: 'Hinweise zum Scan', title: 'Sehr viele Ressourcen – Liste evtl. unvollständig',
      text: 'Der Browser speichert standardmäßig nur 250 Ressourcen-Einträge. Nachgeladene Tracker können fehlen.' });
  }

  // ------------------------------------------------------------ Score
  findings.sort((a, b) => SEVERITY[a.sev].order - SEVERITY[b.sev].order);
  const counts = { critical: 0, warning: 0, info: 0, ok: 0 };
  findings.forEach((f) => counts[f.sev]++);
  let score = 100 - counts.critical * SEVERITY.critical.weight - counts.warning * SEVERITY.warning.weight;
  if (counts.critical) score = Math.min(score, 69);
  score = Math.max(0, Math.min(100, score));
  const grade = score >= 85
    ? { key: 'good', label: 'Gut', text: 'Keine gravierenden Probleme erkannt.' }
    : score >= 60
      ? { key: 'mid', label: 'Verbesserungswürdig', text: 'Einige Punkte sollten angepasst werden.' }
      : { key: 'bad', label: 'Kritisch', text: 'Deutliche Risiken für Abmahnungen oder Bußgelder.' };

  return {
    meta: { url: raw.url, title: raw.title, host: raw.host, base: raw.base, scannedAt: raw.scannedAt, deep: !!browserCookies },
    consentState,
    consent: CONSENT_STATE[consentState],
    consentArtifacts,
    findings,
    services,
    thirdParty: tpList,
    cookies,
    storage: raw.storage,
    counts,
    score,
    grade,
  };
}
