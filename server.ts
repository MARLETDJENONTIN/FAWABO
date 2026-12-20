import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const ADMIN_OWNER_EMAIL = 'djenontinmarlet2@gmail.com';

interface FirebaseConfigFile {
  projectId?: string;
}

function loadFirebaseProjectId(): string {
  const cfgPath = path.resolve(__dirname, 'firebase-applet-config.json');
  try {
    const raw = fs.readFileSync(cfgPath, 'utf8');
    const parsed = JSON.parse(raw) as FirebaseConfigFile;
    if (parsed.projectId && typeof parsed.projectId === 'string') {
      return parsed.projectId;
    }
  } catch {
    // Fallback below if config is provided via env
  }
  return process.env.FIREBASE_PROJECT_ID?.trim() || '';
}

const FIREBASE_PROJECT_ID = loadFirebaseProjectId();

let cachedCerts: Record<string, string> = {};
let certsExpiresAt = 0;

async function getGoogleCerts(forceRefresh = false): Promise<Record<string, string>> {
  const now = Date.now();
  if (!forceRefresh && certsExpiresAt > now && Object.keys(cachedCerts).length > 0) {
    return cachedCerts;
  }
  const resp = await fetch(
    'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com',
  );
  if (!resp.ok) {
    throw new Error('Impossible de récupérer les clés publiques Firebase.');
  }
  const cacheControl = resp.headers.get('cache-control') || '';
  const match = cacheControl.match(/max-age=(\d+)/i);
  const maxAgeSec = match ? Number(match[1]) : 3600;
  cachedCerts = (await resp.json()) as Record<string, string>;
  certsExpiresAt = now + maxAgeSec * 1000;
  return cachedCerts;
}

function decodeBase64Url(input: string): Buffer {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + '='.repeat(padLen), 'base64');
}

interface VerifiedFirebaseToken {
  uid: string;
  email: string;
  emailVerified: boolean;
}

async function verifyFirebaseIdToken(
  authHeader: string | undefined,
): Promise<VerifiedFirebaseToken> {
  if (!FIREBASE_PROJECT_ID) {
    throw new Error('Project ID Firebase introuvable sur le serveur.');
  }
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new Error('Jeton d’authentification manquant.');
  }
  const token = authHeader.slice('Bearer '.length).trim();
  const parts = token.split('.');
  if (parts.length !== 3) {
    throw new Error('Format de jeton invalide.');
  }
  const [headerB64, payloadB64, sigB64] = parts;
  const header = JSON.parse(decodeBase64Url(headerB64).toString('utf8')) as {
    alg?: string;
    kid?: string;
  };
  const payload = JSON.parse(decodeBase64Url(payloadB64).toString('utf8')) as {
    aud?: string;
    iss?: string;
    sub?: string;
    exp?: number;
    iat?: number;
    email?: string;
    email_verified?: boolean;
  };

  if (header.alg !== 'RS256' || !header.kid) {
    throw new Error('Algorithme de jeton non supporté.');
  }

  let certs = await getGoogleCerts(false);
  let pem = certs[header.kid];
  if (!pem) {
    certs = await getGoogleCerts(true);
    pem = certs[header.kid];
  }
  if (!pem) {
    throw new Error('Clé de signature Firebase introuvable.');
  }

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();
  const signature = decodeBase64Url(sigB64);
  if (!verifier.verify(pem, signature)) {
    throw new Error('Signature du jeton invalide.');
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (
    payload.aud !== FIREBASE_PROJECT_ID ||
    payload.iss !== `https://securetoken.google.com/${FIREBASE_PROJECT_ID}` ||
    typeof payload.sub !== 'string' ||
    !payload.sub ||
    typeof payload.exp !== 'number' ||
    payload.exp <= nowSec ||
    typeof payload.iat !== 'number' ||
    payload.iat > nowSec + 300
  ) {
    throw new Error('Jeton expiré ou invalide pour ce projet.');
  }

  return {
    uid: payload.sub,
    email: typeof payload.email === 'string' ? payload.email : '',
    emailVerified: Boolean(payload.email_verified),
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim();
}

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;
const rateLimiterBuckets = new Map<string, number[]>();

function isRateLimited(ipKey: string): boolean {
  const now = Date.now();
  const recent = (rateLimiterBuckets.get(ipKey) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS,
  );
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateLimiterBuckets.set(ipKey, recent);
    return true;
  }
  recent.push(now);
  rateLimiterBuckets.set(ipKey, recent);

  if (rateLimiterBuckets.size > 500) {
    for (const [key, timestamps] of rateLimiterBuckets.entries()) {
      const alive = timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (alive.length === 0) {
        rateLimiterBuckets.delete(key);
      } else {
        rateLimiterBuckets.set(key, alive);
      }
    }
  }
  return false;
}

const CONSULTATION_LABELS: Record<string, string> = {
  voyance: 'Voyance & Lecture Spirituelle',
  amour: 'Retour d’affection & Union Éternelle',
  guerison: 'Guérison & Phytothérapie Ancestrale',
  protection: 'Désenvoûtement & Protection Totale',
  prosperite: 'Ouverture d’Affaires & Chance',
};

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim() || 'smtp.hostinger.com';
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER?.trim() || '';
  const pass = process.env.SMTP_PASS || '';
  const adminEmail = process.env.ADMIN_EMAIL?.trim() || 'contact@fawabo.com';
  const fromAddress =
    process.env.SMTP_FROM?.trim() ||
    (user
      ? `"Sanctuaire FAWABO" <${user}>`
      : `"Sanctuaire FAWABO" <${adminEmail}>`);

  return {
    host,
    port,
    secure: port === 465,
    user,
    pass,
    adminEmail,
    fromAddress,
    configured: Boolean(user && pass),
  };
}

interface ConsultationEmailBody {
  clientName?: unknown;
  clientEmail?: unknown;
  clientPhone?: unknown;
  birthDate?: unknown;
  consultationType?: unknown;
  mode?: unknown;
  appointmentDate?: unknown;
  timeSlot?: unknown;
  situationNotes?: unknown;
  selectedRemedies?: unknown;
  referenceCode?: unknown;
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/email-status', async (req: Request, res: Response) => {
    try {
      const decoded = await verifyFirebaseIdToken(req.headers.authorization);
      if (
        !decoded.emailVerified ||
        decoded.email.toLowerCase() !== ADMIN_OWNER_EMAIL.toLowerCase()
      ) {
        res.status(403).json({ error: 'Accès réservé à Maître FAWABO.' });
        return;
      }
      const smtp = getSmtpConfig();
      res.json({
        configured: smtp.configured,
        host: smtp.host,
        port: smtp.port,
        smtpUser: smtp.user || null,
        adminEmail: smtp.adminEmail,
      });
    } catch (err) {
      res.status(401).json({
        error:
          err instanceof Error ? err.message : 'Authentification requise.',
      });
    }
  });

  app.post(
    '/api/send-consultation-emails',
    async (req: Request, res: Response) => {
      const clientIp = req.ip || 'unknown';
      if (isRateLimited(clientIp)) {
        res.status(429).json({
          error:
            'Trop de demandes envoyées en quelques minutes. Veuillez patienter avant de réessayer.',
        });
        return;
      }

      const body = (req.body ?? {}) as ConsultationEmailBody;

      const clientName =
        typeof body.clientName === 'string'
          ? sanitizeHeaderText(body.clientName).slice(0, 120)
          : '';
      const clientEmail =
        typeof body.clientEmail === 'string'
          ? sanitizeHeaderText(body.clientEmail).slice(0, 160)
          : '';
      const clientPhone =
        typeof body.clientPhone === 'string'
          ? sanitizeHeaderText(body.clientPhone).slice(0, 40)
          : '';
      const birthDate =
        typeof body.birthDate === 'string'
          ? sanitizeHeaderText(body.birthDate).slice(0, 20)
          : '';
      const consultationType =
        typeof body.consultationType === 'string' &&
        body.consultationType in CONSULTATION_LABELS
          ? body.consultationType
          : '';
      const mode =
        body.mode === 'en_ligne' || body.mode === 'presentiel'
          ? body.mode
          : '';
      const appointmentDate =
        typeof body.appointmentDate === 'string'
          ? sanitizeHeaderText(body.appointmentDate).slice(0, 20)
          : '';
      const timeSlot =
        typeof body.timeSlot === 'string'
          ? sanitizeHeaderText(body.timeSlot).slice(0, 20)
          : '';
      const situationNotes =
        typeof body.situationNotes === 'string'
          ? body.situationNotes.trim().slice(0, 2000)
          : '';
      const referenceCode =
        typeof body.referenceCode === 'string'
          ? sanitizeHeaderText(body.referenceCode).slice(0, 40)
          : '';
      const selectedRemedies = Array.isArray(body.selectedRemedies)
        ? body.selectedRemedies
            .filter((r): r is string => typeof r === 'string')
            .slice(0, 15)
            .map((r) => sanitizeHeaderText(r).slice(0, 120))
        : [];

      if (
        clientName.length < 2 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail) ||
        clientPhone.length < 6 ||
        !consultationType ||
        !mode ||
        !/^\d{4}-\d{2}-\d{2}$/.test(appointmentDate) ||
        timeSlot.length < 4 ||
        situationNotes.length < 10 ||
        !/^FAW-[A-Z0-9-]+$/.test(referenceCode)
      ) {
        res.status(400).json({ error: 'Données de demande incomplètes ou invalides.' });
        return;
      }

      const smtp = getSmtpConfig();
      if (!smtp.configured) {
        res.status(200).json({
          configured: false,
          sent: false,
          adminEmail: smtp.adminEmail,
          message:
            'Boîte mail Hostinger non encore configurée (variables SMTP_USER / SMTP_PASS manquantes).',
        });
        return;
      }

      const consultLabel = CONSULTATION_LABELS[consultationType];
      const modeLabel =
        mode === 'en_ligne'
          ? 'En ligne (Vidéo / WhatsApp privé)'
          : 'En présentiel au Sanctuaire FAWABO';

      const safeRemediesHtml =
        selectedRemedies.length > 0
          ? `<ul style="margin:8px 0 0;padding-left:18px;color:#091145;">${selectedRemedies
              .map((r) => `<li style="margin:4px 0;">${escapeHtml(r)}</li>`)
              .join('')}</ul>`
          : '<p style="margin:6px 0 0;color:#475569;">Aucune préparation ajoutée.</p>';

      const clientHtml = `
        <div style="font-family:'Plus Jakarta Sans',Arial,sans-serif;background:#F7F9FB;padding:28px 16px;color:#091145;">
          <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;overflow:hidden;">
            <div style="background:#091145;padding:24px 28px;border-bottom:3px solid #D4A843;">
              <p style="margin:0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#F3D37A;font-weight:700;">Sanctuaire Spirituel · Maître FAWABO</p>
              <h1 style="margin:8px 0 0;font-size:22px;color:#FFFFFF;font-weight:800;">Réception de votre demande de rendez-vous</h1>
            </div>
            <div style="padding:28px;">
              <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">Bonjour <strong>${escapeHtml(clientName)}</strong>,</p>
              <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#334155;">
                Votre demande de consultation auprès de <strong>Maître FAWABO</strong> a bien été enregistrée et transmise. Voici le récapitulatif officiel de votre dossier :
              </p>

              <div style="background:#F7F9FB;border:1px solid #E2E8F0;border-radius:12px;padding:18px;margin-bottom:18px;">
                <p style="margin:0 0 8px;font-size:12px;color:#9B6F14;font-weight:700;text-transform:uppercase;">Récapitulatif de la demande</p>
                <p style="margin:4px 0;font-size:14px;"><strong>Référence :</strong> ${escapeHtml(referenceCode)}</p>
                <p style="margin:4px 0;font-size:14px;"><strong>Domaine :</strong> ${escapeHtml(consultLabel)}</p>
                <p style="margin:4px 0;font-size:14px;"><strong>Date &amp; heure souhaitées :</strong> ${escapeHtml(appointmentDate)} à ${escapeHtml(timeSlot)} (GMT / UTC+1)</p>
                <p style="margin:4px 0;font-size:14px;"><strong>Format :</strong> ${escapeHtml(modeLabel)}</p>
              </div>

              <div style="background:#FBF5E6;border:1px solid #D4A843;border-radius:12px;padding:14px 16px;margin-bottom:18px;">
                <p style="margin:0;font-size:13px;line-height:1.6;color:#091145;">
                  <strong>Tarif &amp; honoraires :</strong> Aucun règlement n’est requis à l’avance sur le site. Le tarif de votre accompagnement et des préparations souhaitées sera discuté directement en privé avec Maître FAWABO.
                </p>
              </div>

              <div style="margin-bottom:20px;">
                <p style="margin:0;font-size:12px;color:#9B6F14;font-weight:700;text-transform:uppercase;">Préparations mentionnées</p>
                ${safeRemediesHtml}
              </div>

              <p style="margin:0 0 12px;font-size:13px;line-height:1.6;color:#475569;">
                Pour échanger directement avant votre séance, répondez à ce message ou écrivez à <a href="mailto:${escapeHtml(smtp.adminEmail)}" style="color:#9B6F14;font-weight:600;">${escapeHtml(smtp.adminEmail)}</a>.
              </p>
              <p style="margin:0;font-size:13px;color:#091145;font-weight:700;">Sanctuaire FAWABO — Confidentialité absolue garantie.</p>
            </div>
          </div>
        </div>
      `;

      const adminHtml = `
        <div style="font-family:'Plus Jakarta Sans',Arial,sans-serif;background:#F7F9FB;padding:28px 16px;color:#091145;">
          <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;overflow:hidden;">
            <div style="background:#091145;padding:22px 28px;border-bottom:3px solid #D4A843;">
              <p style="margin:0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#F3D37A;font-weight:700;">Nouvelle Demande par Formulaire</p>
              <h1 style="margin:8px 0 0;font-size:20px;color:#FFFFFF;font-weight:800;">Demande de consultation — ${escapeHtml(clientName)}</h1>
            </div>
            <div style="padding:26px 28px;">
              <div style="background:#FBF5E6;border:1px solid #D4A843;border-radius:12px;padding:16px;margin-bottom:18px;">
                <p style="margin:0;font-size:14px;"><strong>Référence :</strong> ${escapeHtml(referenceCode)}</p>
                <p style="margin:6px 0 0;font-size:13px;color:#8C6210;">Tarif à convenir directement en privé avec le client.</p>
              </div>

              <h2 style="margin:0 0 10px;font-size:14px;color:#9B6F14;text-transform:uppercase;">Coordonnées du client</h2>
              <p style="margin:4px 0;font-size:14px;"><strong>Nom :</strong> ${escapeHtml(clientName)}</p>
              <p style="margin:4px 0;font-size:14px;"><strong>Email :</strong> <a href="mailto:${escapeHtml(clientEmail)}" style="color:#091145;">${escapeHtml(clientEmail)}</a></p>
              <p style="margin:4px 0;font-size:14px;"><strong>Téléphone / WhatsApp :</strong> ${escapeHtml(clientPhone)}</p>
              ${birthDate ? `<p style="margin:4px 0;font-size:14px;"><strong>Date de naissance :</strong> ${escapeHtml(birthDate)}</p>` : ''}

              <h2 style="margin:20px 0 10px;font-size:14px;color:#9B6F14;text-transform:uppercase;">Détails de la séance souhaitée</h2>
              <p style="margin:4px 0;font-size:14px;"><strong>Domaine :</strong> ${escapeHtml(consultLabel)}</p>
              <p style="margin:4px 0;font-size:14px;"><strong>Format :</strong> ${escapeHtml(modeLabel)}</p>
              <p style="margin:4px 0;font-size:14px;"><strong>Créneau :</strong> ${escapeHtml(appointmentDate)} à ${escapeHtml(timeSlot)}</p>

              <h2 style="margin:20px 0 8px;font-size:14px;color:#9B6F14;text-transform:uppercase;">Exposé de la situation</h2>
              <div style="background:#F7F9FB;border:1px solid #E2E8F0;border-radius:10px;padding:14px;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(situationNotes)}</div>

              <h2 style="margin:20px 0 8px;font-size:14px;color:#9B6F14;text-transform:uppercase;">Préparations &amp; Remèdes demandés</h2>
              ${safeRemediesHtml}
            </div>
          </div>
        </div>
      `;

      const clientText = [
        `Bonjour ${clientName},`,
        '',
        'Votre demande de rendez-vous auprès de Maître FAWABO a bien été enregistrée.',
        `Référence : ${referenceCode}`,
        `Domaine : ${consultLabel}`,
        `Date & heure souhaitées : ${appointmentDate} à ${timeSlot}`,
        `Format : ${modeLabel}`,
        'Tarif & honoraires : discutés directement en privé avec Maître FAWABO.',
        selectedRemedies.length > 0
          ? `Préparations : ${selectedRemedies.join(', ')}`
          : '',
        '',
        `Contact : ${smtp.adminEmail}`,
      ]
        .filter(Boolean)
        .join('\n');

      const adminText = [
        `Nouvelle demande FAWABO (${referenceCode})`,
        `Client : ${clientName}`,
        `Email : ${clientEmail}`,
        `Téléphone / WhatsApp : ${clientPhone}`,
        birthDate ? `Naissance : ${birthDate}` : '',
        `Domaine : ${consultLabel}`,
        `Format : ${modeLabel}`,
        `Créneau : ${appointmentDate} à ${timeSlot}`,
        'Tarif : à convenir en privé avec le client',
        selectedRemedies.length > 0
          ? `Préparations : ${selectedRemedies.join(', ')}`
          : 'Préparations : Aucune',
        '',
        `Situation :`,
        situationNotes,
      ]
        .filter(Boolean)
        .join('\n');

      try {
        const transporter = nodemailer.createTransport({
          host: smtp.host,
          port: smtp.port,
          secure: smtp.secure,
          auth: {
            user: smtp.user,
            pass: smtp.pass,
          },
        });

        await Promise.all([
          transporter.sendMail({
            from: smtp.fromAddress,
            to: clientEmail,
            replyTo: smtp.adminEmail,
            subject: `Demande de rendez-vous reçue — Sanctuaire FAWABO (${referenceCode})`,
            text: clientText,
            html: clientHtml,
          }),
          transporter.sendMail({
            from: smtp.fromAddress,
            to: smtp.adminEmail,
            replyTo: clientEmail,
            subject: `[FAWABO] Nouvelle demande : ${clientName} (${appointmentDate} ${timeSlot})`,
            text: adminText,
            html: adminHtml,
          }),
        ]);

        res.json({
          configured: true,
          sent: true,
          clientEmail,
          adminEmail: smtp.adminEmail,
        });
      } catch (err) {
        console.error('Erreur envoi SMTP Hostinger :', err);
        res.status(200).json({
          configured: true,
          sent: false,
          adminEmail: smtp.adminEmail,
          message:
            'Demande enregistrée, mais l’envoi SMTP Hostinger a échoué. Vérifiez vos identifiants SMTP.',
        });
      }
    },
  );

  const resolveBaseUrl = (req: Request): string => {
    const envUrl = process.env.APP_URL?.trim();
    if (envUrl && /^https?:\/\//i.test(envUrl)) {
      return envUrl.replace(/\/+$/, '');
    }
    const rawProto = String(req.headers['x-forwarded-proto'] || req.protocol || 'https')
      .split(',')[0]
      .trim()
      .toLowerCase();
    const proto = rawProto === 'http' ? 'http' : 'https';
    const rawHost = String(req.headers['x-forwarded-host'] || req.get('host') || '')
      .split(',')[0]
      .trim();
    if (!rawHost || !/^[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(rawHost)) return '';
    return `${proto}://${rawHost}`.replace(/\/+$/, '');
  };

  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    const lines = [
      'User-agent: *',
      'Allow: /',
      'Disallow: /api/',
      '',
      `Sitemap: ${baseUrl ? `${baseUrl}/sitemap.xml` : '/sitemap.xml'}`,
      '',
    ];
    res.type('text/plain; charset=utf-8').send(lines.join('\n'));
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req) || 'https://fawabo.com';
    const lastmod = new Date().toISOString().slice(0, 10);
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`;
    res.type('application/xml; charset=utf-8').send(xml);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');
    let cachedHtml = '';
    try {
      cachedHtml = fs.readFileSync(indexHtmlPath, 'utf8');
    } catch {
      cachedHtml = '';
    }

    app.use(express.static(distDir, { index: false }));
    app.get('*', (req: Request, res: Response) => {
      if (!cachedHtml) {
        res.sendFile(indexHtmlPath);
        return;
      }
      const baseUrl = resolveBaseUrl(req);
      let html = cachedHtml;
      if (baseUrl) {
        const ogAssetPath = '/assets/aistudio/fawabo-logo-v2-fond-bleu_34011339.png';
        const canonical = `${baseUrl}/`;
        const absoluteLogo = `${baseUrl}${ogAssetPath}`;
        html = html
          .replaceAll(
            `content="${ogAssetPath}"`,
            `content="${absoluteLogo}"`,
          )
          .replaceAll(
            `"logo": "${ogAssetPath}"`,
            `"logo": "${absoluteLogo}"`,
          )
          .replace(
            '</head>',
            `  <link rel="canonical" href="${canonical}" />\n  <meta property="og:url" content="${canonical}" />\n</head>`,
          );
      }
      res.type('text/html; charset=utf-8').send(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FAWABO server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
