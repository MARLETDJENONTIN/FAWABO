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
          ? `<ul style="margin:8px 0 0;padding-left:18px;color:#2F1C6A;">${selectedRemedies
              .map((r) => `<li style="margin:4px 0;">${escapeHtml(r)}</li>`)
              .join('')}</ul>`
          : '<p style="margin:6px 0 0;color:#673DE6;">Aucune préparation ajoutée.</p>';

      const clientHtml = `
        <div style="font-family:'Plus Jakarta Sans',Arial,sans-serif;background:#FFFFFF;padding:28px 16px;color:#2F1C6A;">
          <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid rgba(103,61,230,0.22);border-radius:16px;overflow:hidden;">
            <div style="background:#673DE6;padding:24px 28px;border-bottom:2px solid #FFFFFF;">
              <p style="margin:0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#FFFFFF;font-weight:700;">Sanctuaire Spirituel · Maître FAWABO</p>
              <h1 style="margin:8px 0 0;font-size:22px;color:#FFFFFF;font-weight:800;">Réception de votre demande de rendez-vous</h1>
            </div>
            <div style="padding:28px;">
              <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#2F1C6A;">Bonjour <strong>${escapeHtml(clientName)}</strong>,</p>
              <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#2F1C6A;">
                Votre demande de consultation auprès de <strong>Maître FAWABO</strong> a bien été enregistrée et transmise. Voici le récapitulatif officiel de votre dossier :
              </p>

              <div style="background:rgba(103, 61, 230, 0.05);border:1px solid rgba(103, 61, 230, 0.18);border-radius:12px;padding:18px;margin-bottom:18px;">
                <p style="margin:0 0 8px;font-size:12px;color:#673DE6;font-weight:700;text-transform:uppercase;">Récapitulatif de la demande</p>
                <p style="margin:4px 0;font-size:14px;color:#2F1C6A;"><strong>Référence :</strong> ${escapeHtml(referenceCode)}</p>
                <p style="margin:4px 0;font-size:14px;color:#2F1C6A;"><strong>Domaine :</strong> ${escapeHtml(consultLabel)}</p>
                <p style="margin:4px 0;font-size:14px;color:#2F1C6A;"><strong>Date &amp; heure souhaitées :</strong> ${escapeHtml(appointmentDate)} à ${escapeHtml(timeSlot)} (GMT / UTC+1)</p>
                <p style="margin:4px 0;font-size:14px;color:#2F1C6A;"><strong>Format :</strong> ${escapeHtml(modeLabel)}</p>
              </div>

              <div style="background:rgba(103, 61, 230, 0.08);border:1px solid #673DE6;border-radius:12px;padding:14px 16px;margin-bottom:18px;">
                <p style="margin:0;font-size:13px;line-height:1.6;color:#2F1C6A;">
                  <strong>Tarif &amp; honoraires :</strong> Aucun règlement n’est requis à l’avance sur le site. Le tarif de votre accompagnement et des préparations souhaitées sera discuté directement en privé avec Maître FAWABO.
                </p>
              </div>

              <div style="margin-bottom:20px;">
                <p style="margin:0;font-size:12px;color:#673DE6;font-weight:700;text-transform:uppercase;">Préparations mentionnées</p>
                ${safeRemediesHtml}
              </div>

              <p style="margin:0 0 12px;font-size:13px;line-height:1.6;color:#2F1C6A;">
                Pour échanger directement avant votre séance, répondez à ce message, écrivez à <a href="mailto:${escapeHtml(smtp.adminEmail)}" style="color:#673DE6;font-weight:600;">${escapeHtml(smtp.adminEmail)}</a> ou sur WhatsApp au <a href="https://wa.me/22968139747" style="color:#673DE6;font-weight:600;">+229 68 13 97 47</a>.
              </p>
              <p style="margin:0;font-size:13px;color:#2F1C6A;font-weight:700;">Sanctuaire FAWABO — Confidentialité absolue garantie.</p>
            </div>
          </div>
        </div>
      `;

      const adminHtml = `
        <div style="font-family:'Plus Jakarta Sans',Arial,sans-serif;background:#FFFFFF;padding:28px 16px;color:#2F1C6A;">
          <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border:1px solid rgba(103,61,230,0.22);border-radius:16px;overflow:hidden;">
            <div style="background:#673DE6;padding:22px 28px;border-bottom:2px solid #FFFFFF;">
              <p style="margin:0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#FFFFFF;font-weight:700;">Nouvelle Demande par Formulaire</p>
              <h1 style="margin:8px 0 0;font-size:20px;color:#FFFFFF;font-weight:800;">Demande de consultation — ${escapeHtml(clientName)}</h1>
            </div>
            <div style="padding:26px 28px;">
              <div style="background:rgba(103, 61, 230, 0.08);border:1px solid #673DE6;border-radius:12px;padding:16px;margin-bottom:18px;">
                <p style="margin:0;font-size:14px;color:#2F1C6A;"><strong>Référence :</strong> ${escapeHtml(referenceCode)}</p>
                <p style="margin:6px 0 0;font-size:13px;color:#673DE6;">Tarif à convenir directement en privé avec le client.</p>
              </div>

              <h2 style="margin:0 0 10px;font-size:14px;color:#673DE6;text-transform:uppercase;">Coordonnées du client</h2>
              <p style="margin:4px 0;font-size:14px;color:#2F1C6A;"><strong>Nom :</strong> ${escapeHtml(clientName)}</p>
              <p style="margin:4px 0;font-size:14px;color:#2F1C6A;"><strong>Email :</strong> <a href="mailto:${escapeHtml(clientEmail)}" style="color:#673DE6;">${escapeHtml(clientEmail)}</a></p>
              <p style="margin:4px 0;font-size:14px;color:#2F1C6A;"><strong>Téléphone / WhatsApp :</strong> ${escapeHtml(clientPhone)}</p>
              ${birthDate ? `<p style="margin:4px 0;font-size:14px;color:#2F1C6A;"><strong>Date de naissance :</strong> ${escapeHtml(birthDate)}</p>` : ''}

              <h2 style="margin:20px 0 10px;font-size:14px;color:#673DE6;text-transform:uppercase;">Détails de la séance souhaitée</h2>
              <p style="margin:4px 0;font-size:14px;color:#2F1C6A;"><strong>Domaine :</strong> ${escapeHtml(consultLabel)}</p>
              <p style="margin:4px 0;font-size:14px;color:#2F1C6A;"><strong>Format :</strong> ${escapeHtml(modeLabel)}</p>
              <p style="margin:4px 0;font-size:14px;color:#2F1C6A;"><strong>Créneau :</strong> ${escapeHtml(appointmentDate)} à ${escapeHtml(timeSlot)}</p>

              <h2 style="margin:20px 0 8px;font-size:14px;color:#673DE6;text-transform:uppercase;">Exposé de la situation</h2>
              <div style="background:rgba(103, 61, 230, 0.05);border:1px solid rgba(103, 61, 230, 0.18);border-radius:10px;padding:14px;font-size:14px;line-height:1.6;white-space:pre-wrap;color:#2F1C6A;">${escapeHtml(situationNotes)}</div>

              <h2 style="margin:20px 0 8px;font-size:14px;color:#673DE6;text-transform:uppercase;">Préparations &amp; Remèdes demandés</h2>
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

  const OG_ASSET_PATH = '/assets/aistudio/fawabo-logo-v2-fond-bleu_34011339.png';

  interface SsrPageMeta {
    path: string;
    label: string;
    title: string;
    description: string;
    h1: string;
    intro: string;
    highlights: string[];
    priority: string;
    changefreq: string;
  }

  const SSR_PAGES: SsrPageMeta[] = [
    {
      path: '/',
      label: 'Accueil',
      title: 'FAWABO — Fa, BO, Sanctuaire Spirituel & Phytothérapie',
      description:
        'FAWABO unit le Fa (16 signes majeurs, 256 signes associés) et le BO (piment de Guinée, plantes) pour vos consultations privées et remèdes traditionnels.',
      h1: 'Consultations spirituelles, phytothérapie traditionnelle et rituels d’harmonie',
      intro:
        'FAWABO est la composition de deux mots : « Fa », système divinatoire de 16 signes majeurs répartis sur 256 signes associés lisant le passé, le présent et le futur, et « BO », association du piment de Guinée, des plantes et de signes de Fa appelant les esprits pour renforcer les médicaments traditionnels.',
      highlights: [
        '6 savons sacrés et 5 parfums rituels consacrés',
        '20 médicaments traditionnels de la phytothérapie',
        'Consultations privées 7j/7 de 07h00 à 19h00',
        'Plan sentimental : Retour d’affection & Unions éternelles',
      ],
      priority: '1.0',
      changefreq: 'weekly',
    },
    {
      path: '/boutique',
      label: 'Boutique',
      title: 'Boutique Officielle FAWABO — Savons, Parfums & Remèdes',
      description:
        'Commandez les savons sacrés, parfums rituels, coffrets consacrés et 20 médicaments traditionnels FAWABO. Expédition discrète et commande privée sur WhatsApp.',
      h1: 'Espace Boutique FAWABO',
      intro:
        'Découvrez tous nos savons sacrés, parfums rituels, coffrets consacrés et 20 médicaments traditionnels renforcés par le BO. Commande confidentielle sur WhatsApp (+229 68 13 97 47) ou par rendez-vous.',
      highlights: [
        'Coffrets rituels prêts à l’emploi : Purification, Protection et Harmonie',
        '6 savons sacrés, 5 parfums rituels & 20 médicaments traditionnels',
        'Expédition discrète sous pli neutre avec notice écrite',
      ],
      priority: '0.95',
      changefreq: 'weekly',
    },
    {
      path: '/savons-parfums',
      label: 'Savons & Parfums',
      title: 'Savons Sacrés & Parfums Rituels — FAWABO',
      description:
        'Découvrez 6 savons sacrés et 5 parfums rituels consacrés par Maître FAWABO pour la chance, l’ouverture d’affaires, le mariage et la protection nocturne.',
      h1: 'Savons Sacrés & Parfums Rituels',
      intro:
        'Six savons médicinaux et cinq élixirs parfumés préparés sous prières et macérations végétales pour l’ouverture, la chance, le mariage, la dominance et la protection nocturne.',
      highlights: [
        'Savon d’attirance de bien, chance, mauvais rêve et fausses promesses',
        'Savon contre hommes et femmes de nuit (esprits mauvais)',
        'Parfums ouverture d’affaires, vente, mariage facile, défense et dominance',
      ],
      priority: '0.9',
      changefreq: 'weekly',
    },
    {
      path: '/phytotherapie',
      label: 'Phytothérapie',
      title: 'Phytothérapie & 20 Remèdes Traditionnels — FAWABO',
      description:
        'Explorez les 20 médicaments traditionnels FAWABO renforcés par le BO : fertilité, vitalité, protection des lieux, désenvoûtement et équilibre naturel.',
      h1: 'Les 20 Médicaments Traditionnels',
      intro:
        'Racines, écorces, baumes et décoctions de la lignée FAWABO renforcés par le BO (piment de Guinée, plantes et signes de Fa) pour un accompagnement complet.',
      highlights: [
        'Fertilité, fibrome et kyste, règles douloureuses, perte blanche, azoospermies',
        'Diabète, prostate, hémorroïdes, maux de ventre et de tête, abcès, plaie',
        'Protection des lieux, désenvoûtement, sorcellerie, épilepsie et paralysie',
      ],
      priority: '0.9',
      changefreq: 'weekly',
    },
    {
      path: '/plan-sentimental',
      label: 'Plan Sentimental',
      title: 'Plan Sentimental & Retour d’Affection — FAWABO',
      description:
        'Accompagnement sentimental confidentiel avec Maître FAWABO : retour d’affection, réconciliation du couple et unions éternelles durables.',
      h1: 'Retour d’Affection & Unions Éternelles',
      intro:
        'Travaux affectifs conduits avec discrétion absolue : pacification des cœurs, levée des interférences extérieures, retour de l’être aimé et scellement durable du foyer.',
      highlights: [
        'Retour d’affection et réconciliation sincère',
        'Unions éternelles et scellement protecteur du foyer',
        'Confidentialité absolue et suivi discret sur 7 à 14 jours',
      ],
      priority: '0.9',
      changefreq: 'weekly',
    },
    {
      path: '/consultation',
      label: 'Consultation',
      title: 'Prendre Rendez-vous Privé (07h–19h) — FAWABO',
      description:
        'Réservez votre consultation du Fa et bilan spirituel privé avec Maître FAWABO (7j/7 de 07h à 19h). Sans compte ni paiement en ligne.',
      h1: 'Prendre Rendez-vous avec Maître FAWABO',
      intro:
        'Consultations 7j/7 de 07h00 à 19h00 (en ligne ou au sanctuaire) via notre formulaire confidentiel. Sans inscription ni paiement en ligne : les modalités et le tarif sont convenus en privé.',
      highlights: [
        'Consultation par le Fa (16 signes majeurs / 256 signes associés)',
        'Créneaux disponibles : 07:00, 09:00, 11:00, 14:00, 16:00, 18:00',
        'Confirmation immédiate par e-mail via contact@fawabo.com',
      ],
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/temoignages',
      label: 'Témoignages',
      title: 'Témoignages & Retours Vérifiés — FAWABO',
      description:
        'Lisez les témoignages vérifiés de consultants accompagnés par Maître FAWABO en plan sentimental, protection, chance et phytothérapie traditionnelle.',
      h1: 'Témoignages & Parcours Transformés',
      intro:
        'Situations initiales, accompagnement spirituel ou cures traditionnelles suivies, et résultats concrets constatés par les consultants.',
      highlights: [
        'Retours vérifiés en plan sentimental, chance, protection et phytothérapie',
        'Partage direct de témoignages après accompagnement',
      ],
      priority: '0.7',
      changefreq: 'weekly',
    },
    {
      path: '/blog',
      label: 'Blog & Rituels',
      title: 'Blog Spirituel & Guides de Rituels — FAWABO',
      description:
        'Consultez les enseignements de Maître FAWABO : lecture du Fa, rituels de purification, usage des savons sacrés, protection nocturne et phytothérapie.',
      h1: 'Le Journal Spirituel de Maître FAWABO',
      intro:
        'Protocoles de bains rituels, interprétation des attaques nocturnes, secrets des plantes médicinales et guides pratiques de purification.',
      highlights: [
        'Rituel de purification lunaire et usage des savons sacrés',
        'Reconnaître les attaques nocturnes et protéger le foyer',
        'Retour d’affection et harmonie durable du couple',
      ],
      priority: '0.8',
      changefreq: 'weekly',
    },
  ];

  const SSR_PAGE_BY_PATH = new Map<string, SsrPageMeta>(
    SSR_PAGES.map((p) => [p.path, p]),
  );

  // Redirections HTTP 301 permanentes pour URLs historiques ou variantes
  const REDIRECT_301_MAP = new Map<string, string>([
    ['/index.html', '/'],
    ['/accueil', '/'],
    ['/home', '/'],
    ['/pharmacopee', '/phytotherapie'],
    ['/remedes', '/phytotherapie'],
    ['/amour', '/plan-sentimental'],
    ['/cote-amour', '/plan-sentimental'],
    ['/rendez-vous', '/consultation'],
    ['/rdv', '/consultation'],
    ['/savons', '/savons-parfums'],
    ['/parfums', '/savons-parfums'],
    ['/shop', '/boutique'],
    ['/produits', '/boutique'],
    ['/catalogue', '/boutique'],
  ]);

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

  // Middleware de redirection 301 (domaine canonique www -> non-www si APP_URL défini, alias, slash final)
  app.use((req: Request, res: Response, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }

    const reqPath = req.path || '/';
    if (
      reqPath.startsWith('/api/') ||
      reqPath.startsWith('/assets/') ||
      reqPath.startsWith('/@') ||
      reqPath.startsWith('/src/') ||
      reqPath.startsWith('/node_modules/') ||
      reqPath === '/robots.txt' ||
      reqPath === '/sitemap.xml' ||
      reqPath === '/favicon.svg' ||
      reqPath === '/site.webmanifest'
    ) {
      next();
      return;
    }

    // 1. Canonicalisation d'hôte (www. <-> non-www.) si APP_URL est défini
    const envUrl = process.env.APP_URL?.trim();
    if (envUrl && /^https?:\/\//i.test(envUrl)) {
      try {
        const canonicalHost = new URL(envUrl).host.toLowerCase();
        const incomingHost = String(req.headers['x-forwarded-host'] || req.get('host') || '')
          .split(',')[0]
          .trim()
          .toLowerCase();
        if (
          incomingHost &&
          incomingHost !== canonicalHost &&
          (incomingHost === `www.${canonicalHost}` ||
            `www.${incomingHost}` === canonicalHost)
        ) {
          res.redirect(301, `${envUrl.replace(/\/+$/, '')}${req.originalUrl}`);
          return;
        }
      } catch {
        // Ignorer une APP_URL invalide
      }
    }

    // 2. Suppression du slash final (/phytotherapie/ -> /phytotherapie)
    const lowerPath = reqPath.toLowerCase();
    const querySuffix = req.originalUrl.includes('?')
      ? req.originalUrl.slice(req.originalUrl.indexOf('?'))
      : '';
    if (reqPath.length > 1 && reqPath.endsWith('/')) {
      const trimmed = lowerPath.replace(/\/+$/, '') || '/';
      const mapped = REDIRECT_301_MAP.get(trimmed) ?? trimmed;
      res.redirect(301, `${mapped}${querySuffix}`);
      return;
    }

    // 3. Alias historiques -> URL canonique 301
    const aliasTarget = REDIRECT_301_MAP.get(lowerPath);
    if (aliasTarget) {
      res.redirect(301, `${aliasTarget}${querySuffix}`);
      return;
    }

    next();
  });

  app.get('/favicon.ico', (_req: Request, res: Response) => {
    res.redirect(301, '/favicon.svg');
  });

  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req) || 'https://www.fawabo.com';
    const lines = [
      'User-agent: *',
      'Allow: /',
      'Allow: /assets/',
      'Disallow: /api/',
      '',
      'User-agent: Googlebot',
      'Allow: /',
      'Allow: /assets/',
      'Disallow: /api/',
      '',
      'User-agent: Googlebot-Image',
      'Allow: /',
      '',
      `Sitemap: ${baseUrl}/sitemap.xml`,
      '',
    ];
    res.type('text/plain; charset=utf-8').send(lines.join('\n'));
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req) || 'https://www.fawabo.com';
    const lastmod = new Date().toISOString().slice(0, 10);
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SSR_PAGES.map(
  (page) => `  <url>
    <loc>${escapeHtml(`${baseUrl}${page.path}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
).join('\n')}
</urlset>`;
    res.type('application/xml; charset=utf-8').send(xml);
  });

  const buildSsrBodyHtml = (page: SsrPageMeta): string => {
    const navLinks = SSR_PAGES.map(
      (p) => `<a href="${escapeHtml(p.path)}">${escapeHtml(p.label)}</a>`,
    ).join(' · ');
    const listItems = page.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');
    return `<div data-ssr-fallback="true" style="max-width:960px;margin:0 auto;padding:48px 24px;font-family:'Plus Jakarta Sans',system-ui,sans-serif;color:#2F1C6A;background:#FFFFFF;">
  <header style="margin-bottom:32px;border-bottom:1px solid #673DE6;padding-bottom:16px;">
    <strong style="color:#2F1C6A;">FAWABO Spiritualiste</strong>
    <nav aria-label="Navigation principale" style="margin-top:8px;">${navLinks}</nav>
  </header>
  <main>
    <h1 style="font-size:32px;margin:0 0 16px;color:#2F1C6A;">${escapeHtml(page.h1)}</h1>
    <p style="font-size:16px;line-height:1.6;margin:0 0 20px;color:#2F1C6A;">${escapeHtml(page.intro)}</p>
    <ul style="line-height:1.8;padding-left:20px;margin:0 0 24px;color:#2F1C6A;">${listItems}</ul>
    <p><a href="/consultation" style="color:#673DE6;font-weight:600;text-decoration:underline;">Prendre rendez-vous en ligne (7j/7 · 07h00 — 19h00)</a></p>
  </main>
  <footer style="margin-top:40px;padding-top:16px;border-top:1px solid #673DE6;font-size:13px;color:#5025D1;">
    Contact : <a href="mailto:contact@fawabo.com" style="color:#2F1C6A;text-decoration:underline;">contact@fawabo.com</a> · WhatsApp : <a href="https://wa.me/22968139747" style="color:#673DE6;text-decoration:underline;">+229 68 13 97 47</a> · Consultations 7j/7 de 07h00 à 19h00
  </footer>
</div>`;
  };

  const injectSsrMeta = (
    templateHtml: string,
    page: SsrPageMeta,
    baseUrl: string,
    isNotFound: boolean,
  ): string => {
    const canonicalUrl = baseUrl ? `${baseUrl}${page.path}` : page.path;
    const absoluteLogo = baseUrl ? `${baseUrl}${OG_ASSET_PATH}` : OG_ASSET_PATH;
    const safeTitle = escapeHtml(page.title);
    const safeDesc = escapeHtml(page.description);
    const safeCanonical = escapeHtml(canonicalUrl);
    const safeLogo = escapeHtml(absoluteLogo);
    const robotsValue = isNotFound
      ? 'noindex, follow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    let html = templateHtml
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="description" content="${safeDesc}" />`,
      )
      .replace(
        /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="robots" content="${robotsValue}" />`,
      )
      .replace(
        /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="googlebot" content="${robotsValue}" />`,
      )
      .replace(
        /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:title" content="${safeTitle}" />`,
      )
      .replace(
        /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:description" content="${safeDesc}" />`,
      )
      .replace(
        /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:title" content="${safeTitle}" />`,
      )
      .replace(
        /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:description" content="${safeDesc}" />`,
      )
      .replaceAll(`content="${OG_ASSET_PATH}"`, `content="${safeLogo}"`)
      .replaceAll(`"logo": "${OG_ASSET_PATH}"`, `"logo": "${safeLogo}"`)
      .replace(
        '"serviceUrl": "/consultation"',
        `"serviceUrl": "${escapeHtml(baseUrl ? `${baseUrl}/consultation` : '/consultation')}"`,
      );

    // Remplacer ou injecter canonical & og:url uniques par page
    if (/rel="canonical"/i.test(html)) {
      html = html.replace(
        /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
        `<link rel="canonical" href="${safeCanonical}" />`,
      );
    } else {
      html = html.replace(
        '</head>',
        `  <link rel="canonical" href="${safeCanonical}" />\n</head>`,
      );
    }

    if (/property="og:url"/i.test(html)) {
      html = html.replace(
        /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:url" content="${safeCanonical}" />`,
      );
    } else {
      html = html.replace(
        '</head>',
        `  <meta property="og:url" content="${safeCanonical}" />\n</head>`,
      );
    }

    // Pré-rendu sémantique SSR dans <div id="root">...</div>
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root">${buildSsrBodyHtml(page)}</div>`,
    );

    return html;
  };

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req: Request, res: Response, next) => {
      try {
        const cleanPath = (req.path || '/').replace(/\/+$/, '').toLowerCase() || '/';
        const matchedPage = SSR_PAGE_BY_PATH.get(cleanPath);
        const isNotFound = !matchedPage;
        const page = matchedPage ?? SSR_PAGES[0];
        const rawTemplate = fs.readFileSync(
          path.resolve(__dirname, 'index.html'),
          'utf8',
        );
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawTemplate);
        const html = injectSsrMeta(transformed, page, resolveBaseUrl(req), isNotFound);
        res
          .status(isNotFound ? 404 : 200)
          .set(
            'X-Robots-Tag',
            isNotFound
              ? 'noindex, follow'
              : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
          )
          .type('text/html; charset=utf-8')
          .send(html);
      } catch (err) {
        next(err);
      }
    });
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
      const cleanPath = (req.path || '/').replace(/\/+$/, '').toLowerCase() || '/';
      const matchedPage = SSR_PAGE_BY_PATH.get(cleanPath);
      const isNotFound = !matchedPage;
      const page = matchedPage ?? SSR_PAGES[0];
      const html = injectSsrMeta(cachedHtml, page, resolveBaseUrl(req), isNotFound);
      res
        .status(isNotFound ? 404 : 200)
        .set(
          'X-Robots-Tag',
          isNotFound
            ? 'noindex, follow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        )
        .type('text/html; charset=utf-8')
        .send(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FAWABO server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
