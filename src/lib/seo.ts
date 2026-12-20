import type { PageId } from '../types';

export interface PageSeoMeta {
  title: string;
  description: string;
}

const DEFAULT_OG_IMAGE_PATH = '/assets/aistudio/fawabo-logo-v2-fond-bleu_34011339.png';

export const PAGE_SEO: Record<PageId, PageSeoMeta> = {
  accueil: {
    title: 'FAWABO — Sanctuaire Spirituel & Phytothérapie',
    description:
      'Consultations spirituelles privées avec Maître FAWABO : savons sacrés, parfums rituels, phytothérapie et plan sentimental. Réservez par formulaire.',
  },
  'savons-parfums': {
    title: 'Savons Sacrés & Parfums Rituels — FAWABO',
    description:
      'Découvrez 6 savons sacrés et 5 parfums rituels consacrés par Maître FAWABO pour la chance, l’ouverture d’affaires, le mariage et la protection nocturne.',
  },
  pharmacopee: {
    title: 'Phytothérapie & Remèdes Traditionnels — FAWABO',
    description:
      'Explorez les 20 médicaments traditionnels de Maître FAWABO : fertilité, vitalité, protection des lieux, désenvoûtement et équilibre naturel du corps.',
  },
  amour: {
    title: 'Plan Sentimental & Retour d’Affection — FAWABO',
    description:
      'Accompagnement sentimental confidentiel avec Maître FAWABO : retour d’affection, réconciliation du couple et unions éternelles durables.',
  },
  consultation: {
    title: 'Prendre Rendez-vous Privé — Sanctuaire FAWABO',
    description:
      'Demandez votre consultation spirituelle privée avec Maître FAWABO via notre formulaire confidentiel. Sans inscription ni paiement en ligne.',
  },
  temoignages: {
    title: 'Témoignages & Retours Vérifiés — FAWABO',
    description:
      'Lisez les témoignages vérifiés de consultants accompagnés par Maître FAWABO en plan sentimental, protection, chance et phytothérapie traditionnelle.',
  },
  blog: {
    title: 'Blog Spirituel & Guides de Rituels — FAWABO',
    description:
      'Consultez les enseignements de Maître FAWABO : rituels de purification, usage des savons sacrés, protection nocturne et conseils en phytothérapie.',
  },
};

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
  const pathname = window.location.pathname || '/';
  const canonicalUrl = `${origin}${pathname}`;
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
