import type { PageId } from '../types';

export interface PageSeoMeta {
  path: string;
  title: string;
  description: string;
}

export const DEFAULT_OG_IMAGE_PATH =
  '/assets/aistudio/fawabo-logo-v2-fond-bleu_34011339.png';

export const PAGE_PATHS: Record<PageId, string> = {
  accueil: '/',
  boutique: '/boutique',
  'savons-parfums': '/savons-parfums',
  pharmacopee: '/phytotherapie',
  amour: '/plan-sentimental',
  consultation: '/consultation',
  temoignages: '/temoignages',
  blog: '/blog',
};

const PATH_TO_PAGE: Record<string, PageId> = {
  '/': 'accueil',
  '/accueil': 'accueil',
  '/boutique': 'boutique',
  '/shop': 'boutique',
  '/produits': 'boutique',
  '/catalogue': 'boutique',
  '/savons-parfums': 'savons-parfums',
  '/savons': 'savons-parfums',
  '/parfums': 'savons-parfums',
  '/phytotherapie': 'pharmacopee',
  '/pharmacopee': 'pharmacopee',
  '/remedes': 'pharmacopee',
  '/plan-sentimental': 'amour',
  '/amour': 'amour',
  '/cote-amour': 'amour',
  '/consultation': 'consultation',
  '/rendez-vous': 'consultation',
  '/rdv': 'consultation',
  '/temoignages': 'temoignages',
  '/blog': 'blog',
};

export const PAGE_SEO: Record<PageId, PageSeoMeta> = {
  accueil: {
    path: '/',
    title: 'FAWABO — Fa, BO, Sanctuaire Spirituel & Phytothérapie',
    description:
      'FAWABO unit le Fa (16 signes majeurs, 256 signes associés) et le BO (piment de Guinée, plantes) pour vos consultations privées et remèdes traditionnels.',
  },
  boutique: {
    path: '/boutique',
    title: 'Boutique Officielle FAWABO — Savons, Parfums & Remèdes',
    description:
      'Commandez les savons sacrés, parfums rituels, coffrets consacrés et 20 médicaments traditionnels FAWABO. Expédition discrète et commande privée sur WhatsApp.',
  },
  'savons-parfums': {
    path: '/savons-parfums',
    title: 'Savons Sacrés & Parfums Rituels — FAWABO',
    description:
      'Découvrez 6 savons sacrés et 5 parfums rituels consacrés par Maître FAWABO pour la chance, l’ouverture d’affaires, le mariage et la protection nocturne.',
  },
  pharmacopee: {
    path: '/phytotherapie',
    title: 'Phytothérapie & 20 Remèdes Traditionnels — FAWABO',
    description:
      'Explorez les 20 médicaments traditionnels FAWABO renforcés par le BO : fertilité, vitalité, protection des lieux, désenvoûtement et équilibre naturel.',
  },
  amour: {
    path: '/plan-sentimental',
    title: 'Plan Sentimental & Retour d’Affection — FAWABO',
    description:
      'Accompagnement sentimental confidentiel avec Maître FAWABO : retour d’affection, réconciliation du couple et unions éternelles durables.',
  },
  consultation: {
    path: '/consultation',
    title: 'Prendre Rendez-vous Privé (07h–19h) — FAWABO',
    description:
      'Réservez votre consultation du Fa et bilan spirituel privé avec Maître FAWABO (7j/7 de 07h à 19h). Sans compte ni paiement en ligne.',
  },
  temoignages: {
    path: '/temoignages',
    title: 'Témoignages & Retours Vérifiés — FAWABO',
    description:
      'Lisez les témoignages vérifiés de consultants accompagnés par Maître FAWABO en plan sentimental, protection, chance et phytothérapie traditionnelle.',
  },
  blog: {
    path: '/blog',
    title: 'Blog Spirituel & Guides de Rituels — FAWABO',
    description:
      'Consultez les enseignements de Maître FAWABO : lecture du Fa, rituels de purification, usage des savons sacrés, protection nocturne et phytothérapie.',
  },
};

export function getPagePath(pageId: PageId): string {
  return PAGE_PATHS[pageId] ?? '/';
}

export function resolvePageFromPath(pathname: string): PageId {
  const clean = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  return PATH_TO_PAGE[clean] ?? 'accueil';
}

export function resolvePageFromLegacyHash(hash: string): PageId | null {
  const raw = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!raw) return null;
  const candidate = `/${raw}`;
  return PATH_TO_PAGE[candidate] ?? null;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyPageSeo(pageId: PageId): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const meta = PAGE_SEO[pageId] ?? PAGE_SEO.accueil;
  document.title = meta.title;

  const origin = window.location.origin;
  const canonicalUrl = `${origin}${meta.path}`;
  const ogImageUrl = `${origin}${DEFAULT_OG_IMAGE_PATH}`;

  upsertMeta('name', 'description', meta.description);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', ogImageUrl);
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);
  upsertMeta('name', 'twitter:image', ogImageUrl);
  upsertCanonical(canonicalUrl);
}
