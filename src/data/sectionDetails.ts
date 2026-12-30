import {
  IMG_AMOUR,
  IMG_BOUTIQUE_COFFRET,
  IMG_BOUTIQUE_ELIXIR,
} from './catalog';
import type { RemedyItem } from '../types';

export interface ProcessStepDetail {
  num: string;
  title: string;
  summary: string;
  duration: string;
  details: string[];
  toPrepare: string;
}

export const PROCESS_STEP_DETAILS: ProcessStepDetail[] = [
  {
    num: '01',
    title: 'Échange privé & écoute',
    summary:
      'Vous prenez contact directement avec Maître FAWABO via WhatsApp (+229 68 13 97 47), e-mail (contact@fawabo.com) ou le formulaire privé.',
    duration: 'Réponse 7j/7 · 07h–19h',
    details: [
      'Aucune création de compte ni carte bancaire demandée.',
      'Présentation libre de votre situation (sentimentale, protection, santé traditionnelle, activité).',
      'Choix du mode d’échange : en ligne (à distance) ou en présentiel au sanctuaire.',
    ],
    toPrepare: 'Vos nom, prénom et un résumé sincère de votre préoccupation.',
  },
  {
    num: '02',
    title: 'Lecture sacrée du Fa',
    summary:
      'Maître FAWABO interroge le système divinatoire du Fa à travers les 16 signes majeurs et les 256 signes associés pour éclairer l’origine du problème.',
    duration: 'Séance dédiée sur créneau réservé',
    details: [
      'Analyse du passé pour identifier les blocages, mémoires ou influences cachées.',
      'Lecture précise du présent afin de comprendre les forces en présence.',
      'Orientation vers les décisions justes et préconisations spirituelles pour le futur.',
    ],
    toPrepare: 'Date de naissance (et prénoms des personnes concernées pour le plan sentimental).',
  },
  {
    num: '03',
    title: 'Prescription BO sur mesure',
    summary:
      'Selon le signe révélé par le Fa, une recommandation précise est établie : savons sacrés, parfums rituels, remèdes de phytothérapie ou coffret complet.',
    duration: 'Bilan écrit clair',
    details: [
      'Association ciblée de piment de Guinée, racines, écorces et plantes consacrées.',
      'Posologie exacte, heures d’usage et précautions d’emploi remises en privé.',
      'Aucune préparation inutile : seule l’action adaptée à votre signe est proposée.',
    ],
    toPrepare: 'Indiquer d’éventuelles allergies ou traitements médicaux en cours.',
  },
  {
    num: '04',
    title: 'Accord en toute discrétion',
    summary:
      'Aucun tarif n’est affiché publiquement et aucun paiement n’est encaissé en ligne : tout est convenu calmement et directement en privé avec Maître FAWABO.',
    duration: 'Transparence avant engagement',
    details: [
      'Explication claire des modalités avant toute préparation au sanctuaire.',
      'Respect absolu de votre situation et de votre confidentialité.',
      'Validation personnelle avant le lancement des travaux ou l’expédition sous pli neutre.',
    ],
    toPrepare: 'Confirmer votre adresse de réception si un envoi discret est souhaité.',
  },
  {
    num: '05',
    title: 'Préparation & suivi discret',
    summary:
      'Chaque préparation est consacrée au sanctuaire, puis accompagnée d’un suivi attentif jusqu’au retour de l’équilibre recherché.',
    duration: 'Cycles de 7, 14 ou 21 jours',
    details: [
      'Consécration artisanale réalisée sous prières et signes du Fa.',
      'Accompagnement pas à pas pendant la durée du bain rituel ou de la cure.',
      'Échange de bilan en fin de cycle pour ajuster si nécessaire.',
    ],
    toPrepare: 'Suivre régulièrement le protocole indiqué et garder le lien sur WhatsApp.',
  },
];

export const COFFRETS_CATALOG: (RemedyItem & {
  highlights: string[];
  recommendedFor: string;
})[] = [
  {
    id: 'coffret-purification-chance',
    name: 'Coffret Purification & Chance',
    category: 'savons',
    categoryLabel: 'Coffret Rituel',
    subtitle: 'Savon d’attirance de bien + Savon de chance + Parfum d’ouverture',
    description:
      'Association harmonieuse préparée sous prières pour purifier l’aura, lever les blocages professionnels et favoriser les ouvertures financières et commerciales.',
    usageRitual:
      'Bain matinal avec le savon de purification pendant 7 jours consécutifs, suivi d’une touche du parfum d’ouverture sur les poignets avant vos rendez-vous.',
    ingredients:
      'Plantes sacrées de chance, écorces aromatiques, piment de Guinée et macération parfumée consacrée par Maître FAWABO.',
    durationCure: 'Cycle complet de 21 jours',
    precautions:
      'Usage externe uniquement. Conserver dans un endroit propre à l’abri de la chaleur.',
    format: 'Coffret de 3 préparations + guide écrit',
    imageUrl: IMG_BOUTIQUE_COFFRET,
    highlights: [
      'Savon d’attirance de bien consacré',
      'Savon de chance & ouverture des affaires',
      'Parfum rituel d’attraction positive',
      'Guide d’utilisation pas à pas inclus',
    ],
    recommendedFor:
      'Commerçants, entrepreneurs, chercheurs d’emploi ou personnes traversant une période de blocage.',
  },
  {
    id: 'coffret-defense-nocturne',
    name: 'Coffret Protection & Défense',
    category: 'medicaments',
    categoryLabel: 'Coffret Rituel',
    subGroup: 'protection',
    subtitle: 'Élixir protecteur BO + Savon contre mauvais rêves et esprits de nuit',
    description:
      'Duo traditionnel conçu pour protéger la personne et le foyer contre les mauvais rêves, les influences occultes et les attaques nocturnes.',
    usageRitual:
      'Bain du soir avant le coucher avec le savon protecteur, accompagné de quelques gouttes d’élixir sur les points d’énergie selon la notice fournie.',
    ingredients:
      'Grains de paradis (piment de Guinée), racines défensives sélectionnées, plantes BO et sceaux de Fa.',
    durationCure: 'Protection continue (14 à 30 jours)',
    precautions:
      'Respecter strictement les heures d’usage indiquées sur la posologie manuscrite.',
    format: 'Coffret de 2 préparations + notice BO',
    imageUrl: IMG_BOUTIQUE_ELIXIR,
    highlights: [
      'Élixir protecteur renforcé par le BO',
      'Savon contre les mauvais rêves & esprits de nuit',
      'Protocole de protection du domicile',
      'Posologie manuscrite remise sous pli neutre',
    ],
    recommendedFor:
      'Sommeil agité, cauchemars récurrents, sentiment de lourdeur spirituelle ou besoin de bouclier protecteur.',
  },
  {
    id: 'coffret-harmonie-sentimentale',
    name: 'Coffret Harmonie & Union',
    category: 'amour',
    categoryLabel: 'Coffret Rituel',
    subtitle: 'Parfum de chance mariage + Bain d’apaisement affectif du foyer',
    description:
      'Préparation dédiée à l’attraction sincère, l’apaisement des tensions conjugales et la protection durable des unions engagées.',
    usageRitual:
      'Utiliser en synergie le soir avant le repos et avant toute rencontre importante ou discussion familiale.',
    ingredients:
      'Essences florales bénies, plantes douces d’harmonie et macération traditionnelle FAWABO.',
    durationCure: 'Cure de 14 jours renouvelable',
    precautions:
      'Accompagné d’un échange confidentiel avec Maître FAWABO selon la situation du couple.',
    format: 'Coffret sentimental complet sous pli neutre',
    imageUrl: IMG_AMOUR,
    highlights: [
      'Parfum rituel de chance mariage & attirance sincère',
      'Bain d’apaisement affectif et de dialogue',
      'Protection contre les jalousies extérieures',
      'Accompagnement discret avec Maître FAWABO',
    ],
    recommendedFor:
      'Couples traversant des tensions, foyers souhaitant renforcer leur union ou célibataires prêts pour une relation sérieuse.',
  },
];

export type FaqCategory =
  | 'all'
  | 'fa-bo'
  | 'tarifs'
  | 'preparations'
  | 'amour'
  | 'rdv';

export interface FaqDetailedEntry {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES: { id: FaqCategory; label: string }[] = [
  { id: 'all', label: 'Toutes les questions' },
  { id: 'fa-bo', label: 'Fa & BO' },
  { id: 'tarifs', label: 'Tarifs & Confidentialité' },
  { id: 'preparations', label: 'Préparations & Envois' },
  { id: 'amour', label: 'Plan Sentimental' },
  { id: 'rdv', label: 'Rendez-vous & Horaires' },
];

export const FULL_FAQ_ITEMS: FaqDetailedEntry[] = [
  {
    id: 'faq-signification',
    category: 'fa-bo',
    question: 'Que signifie exactement FAWABO ?',
    answer:
      'FAWABO unit deux piliers sacrés : le Fa (système divinatoire de 16 signes majeurs répartis sur 256 signes associés lisant le passé, le présent et le futur) et le BO (association de piment de Guinée, de plantes médicinales et de signes du Fa destinée à renforcer l’efficacité des préparations traditionnelles).',
  },
  {
    id: 'faq-256-signes',
    category: 'fa-bo',
    question: 'À quoi servent les 16 signes majeurs et 256 signes associés ?',
    answer:
      'Chaque signe du Fa porte un message précis sur votre chemin de vie, vos blocages actuels et les actions favorables à entreprendre. Les 16 signes majeurs donnent la structure globale, tandis que les 256 signes associés affinent le diagnostic avec une grande précision.',
  },
  {
    id: 'faq-piment-guinee',
    category: 'fa-bo',
    question: 'Pourquoi utiliser le piment de Guinée dans le BO ?',
    answer:
      'Dans la tradition ancestrale, le piment de Guinée (grains de paradis) accompagne les plantes choisies et l’invocation des signes du Fa pour éveiller et amplifier la force active des médicaments traditionnels.',
  },
  {
    id: 'faq-tarifs-prives',
    category: 'tarifs',
    question: 'Pourquoi aucun tarif n’est-il affiché en ligne ?',
    answer:
      'Chaque situation spirituelle ou phytothérapeutique est unique. Aucun paiement n’est effectué en ligne : les honoraires et les modalités sont discutés calmement et directement en privé avec Maître FAWABO avant tout engagement.',
  },
  {
    id: 'faq-compte-cb',
    category: 'tarifs',
    question: 'Dois-je créer un compte ou saisir une carte bancaire ?',
    answer:
      'Non. Le formulaire de demande et l’ajout à votre sélection fonctionnent sans création de compte ni carte bancaire. Votre échange demeure strictement confidentiel.',
  },
  {
    id: 'faq-confidentialite',
    category: 'tarifs',
    question: 'Mes informations personnelles restent-elles secrètes ?',
    answer:
      'Absolument. Seul Maître FAWABO a accès au contenu de votre demande. Aucune coordonnée, situation ou identité n’est affichée publiquement.',
  },
  {
    id: 'faq-commande-preparations',
    category: 'preparations',
    question: 'Comment commander un savon, un parfum ou un coffret rituel ?',
    answer:
      'Ajoutez simplement les préparations souhaitées à votre sélection, puis transmettez-la sur WhatsApp ou joignez-la à votre formulaire de rendez-vous. Maître FAWABO vous confirme la disponibilité, le protocole et les modalités d’envoi discret.',
  },
  {
    id: 'faq-livraison-discretion',
    category: 'preparations',
    question: 'Les préparations sont-elles envoyées discrètement ?',
    answer:
      'Oui. Toutes les préparations sont conditionnées sous pli neutre sans mention apparente du contenu spirituel, accompagnées de leur notice d’utilisation.',
  },
  {
    id: 'faq-delai-effet',
    category: 'preparations',
    question: 'Combien de temps dure une cure ou un bain rituel ?',
    answer:
      'Selon la préparation, un cycle s’étend généralement sur 7, 14 ou 21 jours consécutifs. La durée exacte et les consignes précises sont rappelées sur la fiche qui accompagne chaque remède.',
  },
  {
    id: 'faq-preparer-retour',
    category: 'amour',
    question: 'Que faut-il préparer avant une demande de Retour d’affection ?',
    answer:
      'Les prénoms et noms complets des deux personnes, si possible vos dates de naissance, et un résumé sincère de ce qui a provoqué l’éloignement ou les tensions.',
  },
  {
    id: 'faq-diff-amour',
    category: 'amour',
    question: 'Quelle est la différence entre Retour d’affection et Unions éternelles ?',
    answer:
      'Le Retour d’affection agit lorsque le lien est rompu, refroidi ou menacé par un silence prolongé. L’Union éternelle protège et scelle un couple déjà réuni ou en voie d’engagement officiel contre les jalousies et les interférences extérieures.',
  },
  {
    id: 'faq-horaires',
    category: 'rdv',
    question: 'Quels sont les horaires de consultation ?',
    answer:
      'Le sanctuaire vous accueille et répond 7j/7 de 07h00 à 19h00, en ligne (WhatsApp +229 68 13 97 47) ou en présentiel au sanctuaire.',
  },
  {
    id: 'faq-confirmation',
    category: 'rdv',
    question: 'Vais-je recevoir une confirmation immédiate de ma demande ?',
    answer:
      'Oui. Après envoi du formulaire de rendez-vous, un e-mail récapitulatif contenant votre numéro de référence est transmis à votre adresse ainsi qu’au secrétariat du sanctuaire (contact@fawabo.com).',
  },
];
