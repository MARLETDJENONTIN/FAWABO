import type {
  BlogCategory,
  BlogPostRecord,
  ConsultationType,
  PageId,
  PharmacopeeGroup,
  RemedyCategory,
  RemedyItem,
  TestimonialDomain,
  TestimonialRecord,
} from '../types';

export const IMG_LOGO = '/assets/aistudio/fawabo-logo-v2-fond-bleu_34011339.png';
export const IMG_HERO = '/src/assets/images/hero_fawabo_sanctuary_1797314905087.jpg';
export const IMG_SAVONS = '/src/assets/images/savons_sacres_collection_1797314904091.jpg';
export const IMG_PARFUMS = '/src/assets/images/parfums_rituels_flacons_1797314904596.jpg';
export const IMG_REMEDES = '/src/assets/images/remedes_traditionnels_apothecary_1797314907818.jpg';
export const IMG_AMOUR = '/src/assets/images/amour_rituel_union_1797314904651.jpg';
export const IMG_BLOG = '/src/assets/images/blog_rituel_purification_1797314905795.jpg';
export const IMG_BOUTIQUE_BANNER = '/src/assets/images/boutique_fawabo_banner_1798612799696.jpg';
export const IMG_BOUTIQUE_COFFRET = '/src/assets/images/boutique_coffret_rituel_1798612800426.jpg';
export const IMG_BOUTIQUE_ELIXIR = '/src/assets/images/boutique_elixir_protection_1798612800816.jpg';

export const PAGE_CONFIG: Record<
  PageId,
  {
    id: PageId;
    navLabel: string;
    shortLabel: string;
    kicker: string;
    title: string;
    subtitle: string;
  }
> = {
  accueil: {
    id: 'accueil',
    navLabel: 'Accueil',
    shortLabel: 'Accueil',
    kicker: 'Sanctuaire Spirituel & Guérison',
    title: 'FAWABO — Tradition Vivante',
    subtitle:
      'Voyance sacrée, savons et parfums consacrés, phytothérapie traditionnelle et rituels d’harmonie affective.',
  },
  boutique: {
    id: 'boutique',
    navLabel: 'Boutique',
    shortLabel: 'Boutique',
    kicker: 'Boutique Officielle du Sanctuaire',
    title: 'Espace Boutique FAWABO',
    subtitle:
      'Retrouvez l’ensemble de nos savons sacrés, parfums rituels, coffrets consacrés et 20 médicaments traditionnels renforcés par le BO. Commande confidentielle via WhatsApp ou rendez-vous.',
  },
  'savons-parfums': {
    id: 'savons-parfums',
    navLabel: 'Savons & Parfums',
    shortLabel: 'Savons & Parfums',
    kicker: 'Préparations Externes Consacrées',
    title: 'Savons Sacrés & Parfums Rituels',
    subtitle:
      'Six savons médicinaux et cinq élixirs parfumés préparés sous prières et macérations végétales pour l’ouverture, la chance, le mariage, la dominance et la protection nocturne.',
  },
  pharmacopee: {
    id: 'pharmacopee',
    navLabel: 'Phytothérapie',
    shortLabel: 'Phytothérapie',
    kicker: 'Apothicairerie Traditionnelle',
    title: 'Les 20 Médicaments Traditionnels',
    subtitle:
      'Racines, écorces, baumes et décoctions de la lignée FAWABO : fertilité, fibromes et kystes, prostate, diabète, vitalité masculine, protection des lieux et désenvoûtement.',
  },
  amour: {
    id: 'amour',
    navLabel: 'Plan Sentimental',
    shortLabel: 'Plan Sentimental',
    kicker: 'Haute Tradition Affective',
    title: 'Retour d’Affection & Unions Éternelles',
    subtitle:
      'Travaux affectifs conduits avec discrétion absolue : pacification des cœurs, levée des interférences extérieures, retour de l’être aimé et scellement durable du foyer.',
  },
  consultation: {
    id: 'consultation',
    navLabel: 'Consultation',
    shortLabel: 'Rendez-vous',
    kicker: 'Formulaire de Demande Privée',
    title: 'Prendre Rendez-vous avec Maître FAWABO',
    subtitle:
      'Réservez votre créneau en ligne ou au sanctuaire via notre formulaire confidentiel. Les modalités et le tarif sont convenus directement en privé avec Maître FAWABO.',
  },
  temoignages: {
    id: 'temoignages',
    navLabel: 'Témoignages',
    shortLabel: 'Témoignages',
    kicker: 'Paroles & Retours Vérifiés',
    title: 'Témoignages & Parcours Transformés',
    subtitle:
      'Situations initiales, accompagnement spirituel ou cures traditionnelles suivies, et résultats concrets constatés par les consultants.',
  },
  blog: {
    id: 'blog',
    navLabel: 'Blog & Rituels',
    shortLabel: 'Blog',
    kicker: 'Enseignements & Pratiques',
    title: 'Le Journal Spirituel de Maître FAWABO',
    subtitle:
      'Protocoles de bains rituels, interprétation des attaques nocturnes, secrets des plantes médicinales et guides pratiques de purification.',
  },
  methode: {
    id: 'methode',
    navLabel: 'Comment ça marche',
    shortLabel: '5 Étapes',
    kicker: 'Méthode & Accompagnement',
    title: 'De la Prise de Contact au Rituel',
    subtitle:
      'Un parcours structuré en 5 étapes claires et confidentielles avec Maître FAWABO, sans compte ni paiement en ligne.',
  },
  coffrets: {
    id: 'coffrets',
    navLabel: 'Coffrets Rituels',
    shortLabel: 'Coffrets',
    kicker: 'Synergies Complètes (03)',
    title: 'Nos Coffrets Rituels Prêts à l’Emploi',
    subtitle:
      'Trois associations consacrées selon la tradition du Fa et du BO pour la purification, la défense nocturne et l’harmonie du couple.',
  },
  'fa-bo': {
    id: 'fa-bo',
    navLabel: 'Le Fa & le BO',
    shortLabel: 'Fa & BO',
    kicker: 'Tradition Divinatoire & Phytothérapie',
    title: 'Le Fa (16 & 256 Signes) & La Science du BO',
    subtitle:
      'Découvrez les deux piliers indissociables du Sanctuaire FAWABO : la lecture sacrée du destin et la force des plantes renforcées.',
  },
  faq: {
    id: 'faq',
    navLabel: 'Questions Fréquentes',
    shortLabel: 'FAQ',
    kicker: 'Centre d’Aide & Réponses',
    title: 'Vos Questions, Nos Réponses',
    subtitle:
      'Retrouvez toutes les réponses claires sur les consultations du Fa, la confidentialité, les horaires, les tarifs privés et les préparations.',
  },
  contact: {
    id: 'contact',
    navLabel: 'Contact & Horaires',
    shortLabel: 'Contact',
    kicker: 'Ligne Directe Sanctuaire',
    title: 'Échangez avec Maître FAWABO',
    subtitle:
      'Disponible 7j/7 de 07h00 à 19h00, en ligne via WhatsApp ou par e-mail, ainsi qu’en présentiel au sanctuaire.',
  },
};

export const CATEGORY_LABELS: Record<RemedyCategory, string> = {
  savons: 'Savons Sacrés',
  parfums: 'Parfums Rituels',
  medicaments: 'Médicaments Traditionnels',
  amour: 'Plan Sentimental',
};

export const PHARMACOPEE_GROUP_LABELS: Record<PharmacopeeGroup, string> = {
  protection: 'Protection & Désenvoûtement',
  fertilite: 'Fertilité & Gynécologie',
  vitalite: 'Vitalité Masculine',
  metabolisme: 'Organes & Métabolisme',
  soins: 'Douleurs & Soins Externes',
};

export const CONSULTATION_OPTIONS: {
  id: ConsultationType;
  label: string;
  duration: string;
  summary: string;
  stepsIncluded: string[];
  toPrepare: string;
}[] = [
  {
    id: 'voyance',
    label: 'Voyance & Lecture Spirituelle',
    duration: '45 min',
    summary:
      'Consultation complète par le Fa (16 signes majeurs répartis sur 256 signes associés) pour lire le passé, le présent et le futur et déceler les blocages invisibles.',
    stepsIncluded: [
      'Lecture du Fa (passé, présent et futur) selon vos signes associés',
      'Identification des influences familiales, professionnelles ou occultes',
      'Orientation vers les préparations, plantes et travaux BO adaptés',
    ],
    toPrepare: 'Votre nom complet, date de naissance et 3 questions prioritaires.',
  },
  {
    id: 'amour',
    label: 'Retour d’affection & Union Éternelle',
    duration: '60 min',
    summary:
      'Analyse du lien affectif, réconciliation des cœurs et prescription d’un rituel d’harmonisation durable.',
    stepsIncluded: [
      'Lecture comparée des deux prénoms et état du lien affectif',
      'Détection des tiers nuisibles ou blocages émotionnels',
      'Définition du rituel exact (Retour d’affection ou Union éternelle)',
    ],
    toPrepare: 'Les deux prénoms complets, la chronologie de la séparation ou tension.',
  },
  {
    id: 'guerison',
    label: 'Guérison & Phytothérapie Ancestrale',
    duration: '45 min',
    summary:
      'Bilan traditionnel ciblé et préparation personnalisée à base de racines, écorces et plantes médicinales.',
    stepsIncluded: [
      'Analyse des symptômes, antécédents et durée du trouble',
      'Sélection des plantes, écorces ou baumes adaptés à votre terrain',
      'Établissement de la posologie et du suivi sur 14 à 45 jours',
    ],
    toPrepare: 'Liste des symptômes, traitements en cours et durée des troubles.',
  },
  {
    id: 'protection',
    label: 'Désenvoûtement & Protection Totale',
    duration: '50 min',
    summary:
      'Purification contre la sorcellerie, les esprits de nuit, les blocages persistants et sécurisation des lieux.',
    stepsIncluded: [
      'Diagnostic des attaques nocturnes, mauvais rêves ou lieux chargés',
      'Protocole d’urgence de rupture et purification de l’aura',
      'Plan de sécurisation durable (personne, maison, boutique ou bureau)',
    ],
    toPrepare: 'Description des rêves récurrents ou incidents constatés au lieu de vie.',
  },
  {
    id: 'prosperite',
    label: 'Ouverture d’Affaires & Chance',
    duration: '45 min',
    summary:
      'Déblocage financier, attraction de clientèle et consécration de savons ou parfums d’ouverture.',
    stepsIncluded: [
      'Lecture des freins commerciaux, fausses promesses ou stagnation',
      'Prescription ciblée (Savon d’attirance, Parfum de chance pour vendre ou dominance)',
      'Calendrier favorable des démarches, signatures et lancements',
    ],
    toPrepare: 'Secteur d’activité, localisation de la boutique ou projets en attente.',
  },
];

export const REMEDIES_CATALOG: RemedyItem[] = [
  // ── 01. LES DIFFÉRENTS TYPES DE SAVONS (6) ───────────────────────────────────
  {
    id: 'savon-attirance-bien',
    name: 'Savon d’attirance de bien',
    category: 'savons',
    categoryLabel: 'Savons Sacrés',
    subtitle: 'Magnétisme positif · Prospérité & faveurs',
    description:
      'Préparé selon la tradition ancestrale avec du savon noir pur, des feuilles d’abondance et des résines consacrées pour attirer les opportunités, l’argent et la bienveillance.',
    usageRitual:
      'Bain matinal à l’eau tiède pendant 7 jours consécutifs en formulant vos intentions claires avant la journée.',
    ingredients:
      'Savon noir artisanal non raffiné, feuilles d’hysope sacrée, miel sauvage consacré, poudre de résine dorée et beurre de karité pur.',
    durationCure: 'Cure de 7 matins consécutifs (renouvelable chaque début de mois)',
    precautions:
      'Usage strictement personnel. Ne pas utiliser d’éponge synthétique déjà usagée ni prêter le pain à une autre personne.',
    format: 'Pain consacré 250g',
    imageUrl: IMG_SAVONS,
  },
  {
    id: 'savon-esprits-nuit',
    name: 'Savon contre hommes et femmes de nuit (esprits mauvais)',
    category: 'savons',
    categoryLabel: 'Savons Sacrés',
    subtitle: 'Bouclier nocturne · Rupture des liens occultes',
    description:
      'Formulé à partir d’écorces protectrices et d’herbes de rupture spirituelle pour éloigner définitivement les visites nocturnes, la fatigue au réveil et les blocages affectifs.',
    usageRitual:
      'Toilette du soir avant le coucher sans essuyer immédiatement le corps, accompagnée de la prière de clôture fournie.',
    ingredients:
      'Écorces de bois amer, feuilles de citronnelle sauvage, soufre végétal purifié, sel gemme consacré et huile de palmiste noire.',
    durationCure: '14 nuits consécutives puis 2 fois par semaine en entretien',
    precautions:
      'Éviter le contact direct avec les yeux. Conserver le savon dans un récipient sec hors de la salle de bain commune.',
    format: 'Pain consacré 250g',
    imageUrl: IMG_SAVONS,
  },
  {
    id: 'savon-chance',
    name: 'Savon de chance',
    category: 'savons',
    categoryLabel: 'Savons Sacrés',
    subtitle: 'Ouverture des portes · Réussite sociale',
    description:
      'Nettoie l’aura des lourdeurs accumulées et ravive le rayonnement personnel avant les démarches importantes, entretiens, examens et rencontres décisives.',
    usageRitual:
      'Utilisation trois matins par semaine (lundi, jeudi et dimanche) avec une éponge végétale neuve.',
    ingredients:
      'Base végétale de karité et cacao, fleurs de basilic sacré, essences d’agrumes rituelles et poudre d’écorce d’ouverture.',
    durationCure: 'Rythme hebdomadaire (lundi, jeudi, dimanche) pendant 1 mois',
    precautions:
      'Ne pas appliquer de parfum industriel alcoolisé immédiatement après le rinçage rituel.',
    format: 'Pain consacré 250g',
    imageUrl: IMG_SAVONS,
  },
  {
    id: 'savon-mauvais-reves',
    name: 'Savon contre mauvais rêve',
    category: 'savons',
    categoryLabel: 'Savons Sacrés',
    subtitle: 'Sommeil apaisé · Clarté onirique',
    description:
      'Calme l’agitation astrale nocturne, dissipe les cauchemars répétitifs et restaure un sommeil profond sous protection spirituelle.',
    usageRitual:
      'Lavage complet du corps et du visage le soir, suivi d’un rinçage à l’eau fraîche avant minuit.',
    ingredients:
      'Feuilles apaisantes de verveine africaine, encens oliban, beurre de karité battu et racines protectrices du sommeil.',
    durationCure: '7 à 21 soirs selon l’intensité des cauchemars',
    precautions:
      'Éviter de manger très lourd après 21h durant la cure et garder la chambre aérée avant le coucher.',
    format: 'Pain consacré 250g',
    imageUrl: IMG_SAVONS,
  },
  {
    id: 'savon-allonger-penis',
    name: 'Savon pour allonger le pénis',
    category: 'savons',
    categoryLabel: 'Savons Sacrés',
    subtitle: 'Vitalité masculine · Tonification naturelle',
    description:
      'Savon médicinal enrichi en beurre de karité brut, racines stimulantes et extraits végétaux favorisant la microcirculation et le développement harmonieux.',
    usageRitual:
      'Application locale par massage doux de 5 minutes matin et soir à l’eau tiède sur une cure de 21 jours.',
    ingredients:
      'Beurre de karité pur, huile de Kigelia africana, racines toniques broyées, gingembre sauvage et macérat de plantes vasculaires.',
    durationCure: 'Cure suivie de 21 à 30 jours (2 massages tièdes par jour)',
    precautions:
      'Ne pas appliquer sur une peau irritée ou lésée. Rincer soigneusement à l’eau tiède après 5 minutes de pose.',
    format: 'Pot artisanal 300g',
    imageUrl: IMG_SAVONS,
  },
  {
    id: 'savon-fausses-promesses',
    name: 'Savon contre les fausses promesses',
    category: 'savons',
    categoryLabel: 'Savons Sacrés',
    subtitle: 'Parole tenue · Concrétisation des engagements',
    description:
      'Destiné aux personnes dont les projets ou aides promis n’aboutissent jamais. Lève le voile de déception et ancre le respect de la parole donnée.',
    usageRitual:
      'Bain rituel avant tout rendez-vous professionnel ou financier afin de sceller la fiabilité des échanges.',
    ingredients:
      'Sève d’écorces de stabilité, racines de vérité, cendre végétale bénie et savon noir maturé en jarre.',
    durationCure: 'Bain ciblé la veille et le matin de chaque rendez-vous décisif',
    precautions:
      'Tenir ses propres engagements durant la période d’usage pour préserver l’accord spirituel.',
    format: 'Pain consacré 250g',
    imageUrl: IMG_SAVONS,
  },

  // ── 02. LES DIFFÉRENTS TYPES DE PARFUM (5) ───────────────────────────────────
  {
    id: 'parfum-ouverture-affaires',
    name: 'Parfum d’ouverture d’affaires',
    category: 'parfums',
    categoryLabel: 'Parfums Rituels',
    subtitle: 'Prospérité commerciale · Contrats & projets',
    description:
      'Élixir aromatique macéré avec des résines de myrrhe, bois sacrés et essences rares pour ouvrir les voies professionnelles et débloquer les situations stagnantes.',
    usageRitual:
      'Appliquer quelques gouttes sur les poignets, la nuque et les documents professionnels avant de quitter le domicile.',
    ingredients:
      'Résine de myrrhe dorée, bois de santal consacré, huile essentielle de cannelle noble et feuilles d’attraction.',
    durationCure: 'Usage quotidien matinal (flacon actif 45 à 60 jours)',
    precautions:
      'Usage externe uniquement. Ne pas exposer le flacon en plein soleil pour préserver la charge aromatique.',
    format: 'Flacon consacré 50 ml',
    imageUrl: IMG_PARFUMS,
  },
  {
    id: 'parfum-chance-vendre',
    name: 'Parfum de chance pour vendre',
    category: 'parfums',
    categoryLabel: 'Parfums Rituels',
    subtitle: 'Attraction de clientèle · Commerce florissant',
    description:
      'Spécialement conçu pour les commerçants, boutiques et prestataires souhaitant attirer une clientèle fidèle et conclure des ventes quotidiennes avec aisance.',
    usageRitual:
      'Vaporiser légèrement à l’entrée de la boutique, sur les mains et autour de la caisse chaque matin.',
    ingredients:
      'Macération de benjoin de Sumatra, essence de bergamote, poudre d’aimant naturel et fleurs d’abondance.',
    durationCure: 'Application chaque matin à l’ouverture du commerce',
    precautions:
      'Maintenir l’entrée de la boutique propre et dégagée avant la vaporisation matinale.',
    format: 'Flacon consacré 50 ml',
    imageUrl: IMG_PARFUMS,
  },
  {
    id: 'parfum-marier-facilement',
    name: 'Parfum de chance pour se marier facilement',
    category: 'parfums',
    categoryLabel: 'Parfums Rituels',
    subtitle: 'Charme sacré · Union sérieuse & engagement',
    description:
      'Dégage une aura douce et magnétique qui lève les blocages sentimentaux, attire un partenaire sérieux et favorise l’engagement officiel du mariage.',
    usageRitual:
      'Déposer une goutte derrière les oreilles et sur le plexus du cœur avant chaque sortie ou rencontre.',
    ingredients:
      'Pétales de rose de Damas macérés, bois d’ambre doux, musc végétal blanc et feuilles de concorde.',
    durationCure: 'Application continue sur 28 jours lunaires',
    precautions:
      'Ne pas prêter le flacon. Accompagner l’usage d’une intention sincère d’union stable.',
    format: 'Flacon consacré 50 ml',
    imageUrl: IMG_PARFUMS,
  },
  {
    id: 'parfum-esprits-mauvais',
    name: 'Parfum contre les esprits mauvais',
    category: 'parfums',
    categoryLabel: 'Parfums Rituels',
    subtitle: 'Purification atmosphérique · Défense spirituelle',
    description:
      'Macération d’encens purificateurs et d’huiles végétales éloignant instantanément les énergies hostiles, la jalousie et les présences indésirables.',
    usageRitual:
      'Appliquer aux quatre coins de la chambre le soir ou sur les tempes lors de déplacements sensibles.',
    ingredients:
      'Oliban pur, rue odorante, clous de girofle macérés, camphre naturel et huile de graines noires.',
    durationCure: 'Chaque soir ou avant tout déplacement en milieu chargé',
    precautions:
      'Tenir hors de portée des jeunes enfants et éviter le contour immédiat des yeux.',
    format: 'Flacon consacré 50 ml',
    imageUrl: IMG_PARFUMS,
  },
  {
    id: 'parfum-dominance',
    name: 'Parfum de dominance',
    category: 'parfums',
    categoryLabel: 'Parfums Rituels',
    subtitle: 'Autorité naturelle · Charisme & respect',
    description:
      'Confère prestance, maîtrise de la parole et ascendant positif lors des négociations, procès, directions d’équipe ou réunions décisives.',
    usageRitual:
      'Appliquer sur le front, la paume droite et le col avant toute prise de parole importante.',
    ingredients:
      'Cèdre rouge sacré, vétiver racine, poivre de Guinée distillé et résine de commandement.',
    durationCure: 'À la demande avant audiences, négociations et responsabilités',
    precautions:
      'À utiliser dans un esprit de justice et d’autorité sereine, sans chercher à nuire injustement.',
    format: 'Flacon consacré 50 ml',
    imageUrl: IMG_PARFUMS,
  },

  // ── 03. LES MÉDICAMENTS TRADITIONNELS (20) ──────────────────────────────────
  {
    id: 'med-ejaculation-precoce',
    name: 'Lutte contre l’éjaculation précoce',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'vitalite',
    subtitle: 'Endurance intime · Équilibre nerveux',
    description:
      'Décoction concentrée d’écorces et de racines fortifiantes visant à restaurer le contrôle, la sérénité physique et l’endurance durable.',
    usageRitual:
      'Une cuillerée matin et soir dans de l’eau tiède ou du miel pur pendant 21 jours.',
    ingredients:
      'Écorces de Pausinystalia, racines de petit cola, poudre de gingembre noir et miel pur.',
    durationCure: '21 jours de prise régulière',
    precautions:
      'Réduire l’alcool et les boissons excitantes pendant toute la durée de la cure.',
    format: 'Préparation 500 ml + poudre',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-allongement-penis',
    name: 'Allongement de pénis',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'vitalite',
    subtitle: 'Cure naturelle · Volume & vigueur',
    description:
      'Association d’huile végétale médicinale et de poudre de racines ancestrales agissant en synergie pour stimuler les tissus et renforcer la fermeté.',
    usageRitual:
      'Massage externe quotidien associé à une prise interne matinale selon le protocole joint.',
    ingredients:
      'Macérat huileux de Kigelia, beurre de karité brut, racines stimulantes séchées à l’ombre.',
    durationCure: 'Kit complet de 30 jours',
    precautions:
      'Respecter des gestes progressifs et doux ; ne jamais forcer sur les tissus.',
    format: 'Kit complet 30 jours',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-hemorroides',
    name: 'Hémorroïdes',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'metabolisme',
    subtitle: 'Apaisement rapide · Voie interne & externe',
    description:
      'Remède traditionnel combinant tisane astringente et baume apaisant pour soulager les inflammations, saignements et douleurs hémorroïdaires internes ou externes.',
    usageRitual:
      'Infusion tiède deux fois par jour et application locale du baume après toilette.',
    ingredients:
      'Écorces astringentes de mangoustanier sauvage, feuilles de Cassia alata et baume au karité apaisant.',
    durationCure: '14 à 21 jours selon l’ancienneté de la crise',
    precautions:
      'Éviter les épices fortes et le piment durant la cure ; privilégier une bonne hydratation.',
    format: 'Tisane + Baume 150g',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-maux-ventre',
    name: 'Tous les maux de ventre',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'metabolisme',
    subtitle: 'Confort digestif · Coliques & ulcères',
    description:
      'Préparation à large spectre apaisant ballonnements, spasmes gastriques, brûlures d’estomac et troubles intestinaux chroniques.',
    usageRitual:
      'Un verre d’infusion tiède avant les deux principaux repas pendant 14 jours.',
    ingredients:
      'Racines amères digestives, feuilles de papayer fermentées, clou de girofle et argile blanche purifiée.',
    durationCure: '14 jours (renouvelable après une pause de 7 jours)',
    precautions:
      'Conserver l’élixir au frais à l’abri de la lumière. Secouer avant chaque prise.',
    format: 'Flacon d’élixir 500 ml',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-maux-tete',
    name: 'Tous les maux de tête',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'soins',
    subtitle: 'Migraines rebelles · Libération crânienne',
    description:
      'Synergie de plantes calmantes et d’inhalation aromatique traditionnelle pour soulager les céphalées tenaces, tensions nerveuses et migraines persistantes.',
    usageRitual:
      'Friction douce sur les tempes et infusion apaisante en fin de journée.',
    ingredients:
      'Feuilles de basilic africain, menthol végétal naturel, poudre d’écorces calmantes et huile de sésame.',
    durationCure: 'Traitement ponctuel ou cure apaisante de 14 jours',
    precautions:
      'Ne pas appliquer trop près des paupières lors de la friction des tempes.',
    format: 'Poudre + Huile 100 ml',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-fibrome-kyste',
    name: 'Fibrome et kyste',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'fertilite',
    subtitle: 'Phytothérapie féminine · Résorption naturelle',
    description:
      'Traitement de fond à base d’écorces sélectionnées pour soutenir l’organisme dans la réduction progressive des fibromes utérins et kystes ovariens.',
    usageRitual:
      'Cure rigoureuse de 30 à 45 jours avec suivi personnalisé par Maître FAWABO.',
    ingredients:
      'Écorces de Khaya senegalensis, racines de Nauclea latifolia, feuilles dépuratives utérines.',
    durationCure: 'Cure complète de 30 à 45 jours (3 flacons)',
    precautions:
      'Contre-indiqué pendant la grossesse confirmée. Suivi échographique recommandé pour observer l’évolution.',
    format: 'Cure complète 3 flacons',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-epilepsie',
    name: 'Épilepsie',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'protection',
    subtitle: 'Stabilisation nerveuse · Volet médicinal & spirituel',
    description:
      'Accompagnement ancestral visant à espacer et calmer les crises grâce à des préparations végétales apaisantes et une protection spirituelle dédiée.',
    usageRitual:
      'Posologie progressive adaptée lors de la consultation préalable obligatoire.',
    ingredients:
      'Racines apaisantes du système nerveux, feuilles rares de stabilisation et décoction rituelle personnalisée.',
    durationCure: 'Protocole progressif de 45 à 90 jours selon bilan',
    precautions:
      'Ne jamais interrompre brutalement un suivi médical existant sans avis ; posologie ajustée au cas par cas.',
    format: 'Protocole sur mesure',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-paralysie',
    name: 'Contre paralysie',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'soins',
    subtitle: 'Réactivation musculaire · Soin profond',
    description:
      'Baumes chauffants de racines rares et décoctions stimulantes destinés à favoriser la récupération nerveuse et la mobilité des membres affaiblis.',
    usageRitual:
      'Frictions quotidiennes des zones concernées accompagnées de bains de vapeur aux plantes.',
    ingredients:
      'Huile chaude de racines tonifiantes, poivre long africain, beurre de palmiste noir et feuilles de vapeur.',
    durationCure: 'Cure active de 30 jours avec massages matin et soir',
    precautions:
      'Se laver les mains après application du baume chauffant. Éviter les courants d’air froid après le bain de vapeur.',
    format: 'Kit friction + décoction',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-protection-lieux',
    name: 'Protection de lieux de travail, boutique ou maison',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'protection',
    subtitle: 'Sanctuarisation · Contre vol, feu & jalousie',
    description:
      'Préparation protectrice scellée pour sécuriser durablement habitations, commerces, ateliers et bureaux contre les intrusions physiques et spirituelles.',
    usageRitual:
      'Aspersion aux quatre angles du lieu et placement du talisman végétal au seuil d’entrée.',
    ingredients:
      'Écorces scellées de garde, poudre protectrice des quatre vents, eau lustrale consacrée et sachet végétal.',
    durationCure: 'Installation unique avec renouvellement conseillé tous les 12 mois',
    precautions:
      'Réaliser la pose au lever du jour ou à minuit dans le calme, portes fermées.',
    format: 'Coffret de protection',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-abces',
    name: 'Abcès',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'soins',
    subtitle: 'Drainage naturel · Cicatrisation rapide',
    description:
      'Cataplasme végétal purifiant permettant d’assécher, de drainer et d’apaiser rapidement les abcès cutanés et furoncles récidivants.',
    usageRitual:
      'Application locale en cataplasme tiède deux fois par jour jusqu’à résorption complète.',
    ingredients:
      'Feuilles broyées de Jatropha, argile verte purifiée, miel brut et résine antiseptique naturelle.',
    durationCure: '7 à 10 jours jusqu’à cicatrisation complète',
    precautions:
      'Nettoyer la zone avec de l’eau tiède propre avant chaque renouvellement du cataplasme.',
    format: 'Pot de pâte végétale 200g',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-regles-douloureuses',
    name: 'Règle douloureuse',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'fertilite',
    subtitle: 'Cycle harmonieux · Anti-spasmes naturel',
    description:
      'Infusion traditionnelle féminine régulant le flux menstruel, calmant les crampes pelviennes sévères et purifiant l’appareil reproducteur.',
    usageRitual:
      'Débuter 5 jours avant le cycle et poursuivre pendant les premiers jours des menstrues.',
    ingredients:
      'Feuilles de Gongronema, racines décongestionnantes douces, écorces aromatiques antispasmodiques.',
    durationCure: 'Cycle de 10 jours par mois sur 2 à 3 cycles',
    precautions:
      'Prendre tiède après un repas léger. Limiter les boissons glacées pendant les menstrues.',
    format: 'Sachet plantes + élixir',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-envoutement',
    name: 'Contre envoûtement quelconque',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'protection',
    subtitle: 'Désenvoûtement intégral · Libération',
    description:
      'Préparation de rupture majeure qui dissout les sorts, nœuds occultes, blocages mystiques et malchances persistantes quelle qu’en soit l’origine.',
    usageRitual:
      'Prise interne de purification combinée à un bain de rupture de 3 nuits.',
    ingredients:
      'Racines amères de délivrance, feuilles de rupture, sel noir rituel et décoction purifiante.',
    durationCure: 'Protocole intensif de 3 nuits suivi de 7 jours de consolidation',
    precautions:
      'Suivre scrupuleusement les horaires nocturnes indiqués dans la notice jointe.',
    format: 'Coffret purification totale',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-femmes-steriles',
    name: 'Femmes stériles',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'fertilite',
    subtitle: 'Fertilité féminine · Préparation matricielle',
    description:
      'Remède ancestral dédié aux femmes rencontrant des difficultés à concevoir : nettoie les trompes, harmonise l’ovulation et fortifie la matrice.',
    usageRitual:
      'Protocole de 40 jours débuté après les règles avec suivi attentif du Maître.',
    ingredients:
      'Racines de Sarcocephalus, écorces d’arbres nourriciers, graines de fertilité et miel floral.',
    durationCure: 'Cure complète de 40 jours dès la fin des règles',
    precautions:
      'Suspendre immédiatement la prise dès qu’un retard de règles ou test positif est constaté.',
    format: 'Cure fertilité 40 jours',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-azoospermies',
    name: 'Azoospermies',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'fertilite',
    subtitle: 'Fertilité masculine · Régénération',
    description:
      'Formule concentrée de racines rares et de sèves végétales destinée à stimuler la spermatogenèse, la mobilité et la vitalité reproductive masculine.',
    usageRitual:
      'Prise quotidienne matin et soir durant 45 jours dans du miel naturel.',
    ingredients:
      'Racines de Mondia whitei, sève de palmier rônier, graines stimulantes et pollen végétal pur.',
    durationCure: 'Cure régénérante de 45 jours continus',
    precautions:
      'Éviter le tabac, l’alcool fort et les bains trop chauds durant toute la période de cure.',
    format: 'Cure masculine 45 jours',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-sorcellerie',
    name: 'Contre la sorcellerie',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'protection',
    subtitle: 'Défense souveraine · Renvoi des attaques',
    description:
      'Armure spirituelle et médicinale protégeant l’individu et sa lignée contre les attaques nocturnes, poisons subtils et persécutions occultes.',
    usageRitual:
      'Poudre protectrice à consommer selon les jours sacrés et bain d’enceinte protectrice.',
    ingredients:
      'Poudre calcinée de plantes défensives, écorces blindées, poivre africain et résine consacrée.',
    durationCure: 'Cure protectrice de 21 jours avec protection durable',
    precautions:
      'Ne pas consommer de viande de porc ni d’alcool fort les jours d’activation du rituel.',
    format: 'Préparation blindée',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-plaie-incurable',
    name: 'Plaie incurable',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'soins',
    subtitle: 'Régénération tissulaire · Plaies anciennes',
    description:
      'Poudre d’écorces cicatrisantes et lotion antiseptique traditionnelle conçues pour assécher et refermer les plaies chroniques ou d’origine mystique.',
    usageRitual:
      'Nettoyage avec la lotion végétale puis saupoudrage stérile chaque matin et soir.',
    ingredients:
      'Poudre fine d’écorces cicatrisantes, sève de dragonnier, décoction lavante d’aloès sauvage.',
    durationCure: 'Soins biquotidiens sur 21 à 40 jours selon l’étendue',
    precautions:
      'Protéger la plaie avec une compresse propre entre les applications et éviter l’humidité stagnante.',
    format: 'Lotion + Poudre 200g',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-diabete',
    name: 'Contre diabète',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'metabolisme',
    subtitle: 'Équilibre glycémique · Soutien métabolique',
    description:
      'Décoction amère de plantes ancestrales contribuant à réguler naturellement le taux de sucre, réduire la fatigue et soutenir la fonction pancréatique.',
    usageRitual:
      'Un demi-verre matin et soir en accompagnement d’une hygiène alimentaire équilibrée.',
    ingredients:
      'Feuilles de Momordica charantia, écorces amères de Vernonia, racines régulatrices séchées.',
    durationCure: 'Cure de 1 mois (2 litres de préparation concentrée)',
    precautions:
      'Contrôler régulièrement la glycémie pour éviter toute baisse excessive en cas de traitement parallèle.',
    format: 'Cure 1 mois (2 litres)',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-prostate',
    name: 'Contre prostate',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'metabolisme',
    subtitle: 'Confort urinaire · Décongestion naturelle',
    description:
      'Préparation ciblée pour réduire l’inflammation prostatique, apaiser les envies fréquentes nocturnes et restaurer un jet urinaire fluide.',
    usageRitual:
      'Cure de 30 jours à raison de deux prises tièdes quotidiennes.',
    ingredients:
      'Écorces de Pygeum africanum, graines de courge grillées moulues, racines drainantes.',
    durationCure: 'Cure complète de 30 jours',
    precautions:
      'Boire suffisamment d’eau dans la journée et éviter de boire abondamment juste avant le coucher.',
    format: 'Cure 30 jours',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-perte-blanche',
    name: 'Perte Blanche',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'fertilite',
    subtitle: 'Purification intime · Flore équilibrée',
    description:
      'Infusion purifiante et décoction de toilette intime douce éliminant les pertes abondantes, démangeaisons et déséquilibres internes.',
    usageRitual:
      'Prise orale le matin et bain de siège tiède le soir pendant 14 jours.',
    ingredients:
      'Feuilles d’Alchornea cordifolia, clous de girofle doux, écorces astringentes purifiantes.',
    durationCure: '14 jours matin et soir',
    precautions:
      'Utiliser uniquement de l’eau préalablement bouillie puis tiédie pour le bain de siège.',
    format: 'Kit interne & externe',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-renforcer-sexe',
    name: 'Renforcer le sexe',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subGroup: 'vitalite',
    subtitle: 'Puissance vitale · Énergie & fermeté',
    description:
      'Tonique ancestral puissant ravivant la libido, la fermeté et la vigueur générale chez l’homme comme chez la femme sans effet secondaire brutal.',
    usageRitual:
      'Une cuillerée diluée dans de l’eau chaude ou du lait tiède 3 fois par semaine.',
    ingredients:
      'Poudre de racines royales, maca africaine, gingembre sec, miel sauvage et écorce tonique.',
    durationCure: 'Cure de 3 à 4 semaines (3 prises hebdomadaires)',
    precautions:
      'Ne pas dépasser la dose recommandée par prise ; déconseillé en cas d’hypertension sévère non suivie.',
    format: 'Pot de poudre royale 250g',
    imageUrl: IMG_REMEDES,
  },

  // ── 04. PLAN SENTIMENTAL (2) ─────────────────────────────────────────────────
  {
    id: 'amour-retour-affection',
    name: 'Retour d’affection',
    category: 'amour',
    categoryLabel: 'Plan Sentimental',
    subtitle: 'Réconciliation · Réveil des sentiments sincères',
    description:
      'Rituel ancestral doux et puissant conduit par Maître FAWABO pour apaiser les tensions, dissiper les malentendus ou tiers nuisibles et ramener l’être aimé avec sincérité.',
    usageRitual:
      'Nécessite une consultation préalable avec les prénoms complets afin d’aligner le travail spirituel sur votre situation.',
    ingredients:
      'Bougies de concorde consacrées, miel de réconciliation, parfum d’attrait affectif et prières nominales.',
    durationCure: 'Travail rituel de 7 à 14 jours avec suivi continu',
    precautions:
      'Strictement confidentiel. Éviter les reproches ou provocations envers le partenaire pendant la phase d’apaisement.',
    format: 'Travail rituel complet',
    imageUrl: IMG_AMOUR,
  },
  {
    id: 'amour-unions-eternelles',
    name: 'Unions éternelles',
    category: 'amour',
    categoryLabel: 'Plan Sentimental',
    subtitle: 'Scellement du couple · Fidélité & harmonie',
    description:
      'Cérémonie spirituelle de consolidation protégeant le foyer contre la séparation, l’infidélité et les jalousies extérieures afin de bâtir une union durable.',
    usageRitual:
      'Inclut l’alignement astral des deux partenaires, la bougie consacrée et le talisman de foyer.',
    ingredients:
      'Cordons d’alliance bénis, huiles d’harmonie conjugale, encens d’union et scellement protecteur du foyer.',
    durationCure: 'Cérémonie de scellement + protection permanente du couple',
    precautions:
      'Requiert les prénoms complets et dates de naissance (si connues) des deux membres du couple.',
    format: 'Cérémonie & scellement',
    imageUrl: IMG_AMOUR,
  },
];

export const SYNERGIES_SAVONS_PARFUMS: {
  title: string;
  goal: string;
  soapId: string;
  perfumeId: string;
  guidance: string;
}[] = [
  {
    title: 'Synergie Commerce & Ouverture',
    goal: 'Débloquer un commerce stagnant et honorer les promesses de contrats',
    soapId: 'savon-fausses-promesses',
    perfumeId: 'parfum-chance-vendre',
    guidance:
      'Bain matinal avec le Savon contre les fausses promesses suivi d’une vaporisation du Parfum de chance pour vendre à l’entrée du lieu de travail.',
  },
  {
    title: 'Synergie Bouclier Nocturne',
    goal: 'Stopper les visites nocturnes, cauchemars et blocages spirituels',
    soapId: 'savon-esprits-nuit',
    perfumeId: 'parfum-esprits-mauvais',
    guidance:
      'Toilette du soir au Savon contre hommes et femmes de nuit, puis application du Parfum contre les esprits mauvais aux quatre coins du lit.',
  },
  {
    title: 'Synergie Mariage & Rayonnement',
    goal: 'Dissiper les lenteurs affectives et attirer une union sérieuse',
    soapId: 'savon-chance',
    perfumeId: 'parfum-marier-facilement',
    guidance:
      'Bain d’ouverture trois matins par semaine au Savon de chance avant d’appliquer le Parfum de chance pour se marier facilement sur le plexus.',
  },
  {
    title: 'Synergie Leadership & Prospérité',
    goal: 'Obtenir respect, signatures décisives et opportunités d’affaires',
    soapId: 'savon-attirance-bien',
    perfumeId: 'parfum-dominance',
    guidance:
      'Cure matinale au Savon d’attirance de bien couplée au Parfum de dominance avant chaque rendez-vous ou négociation.',
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialRecord[] = [
  {
    id: 'temoignage-1',
    authorName: 'Aïcha K.',
    city: 'Abidjan, Côte d’Ivoire',
    domain: 'amour',
    beforeSituation:
      'Après 6 mois de silence total et une séparation brutale due à des tensions familiales, je n’avais plus aucun espoir de réconciliation.',
    outcome:
      'Dès la deuxième semaine suivant la consultation et le rituel de retour d’affection de Maître FAWABO, le dialogue s’est rouvert avec apaisement. Nous sommes aujourd’hui fiancés.',
    rating: 5,
    approved: true,
    displayDate: 'Novembre 2026',
  },
  {
    id: 'temoignage-2',
    authorName: 'Jean-Baptiste D.',
    city: 'Cotonou, Bénin',
    domain: 'prosperite',
    beforeSituation:
      'Ma boutique stagnait depuis près d’un an avec des promesses de commandes jamais honorées et une fatigue constante.',
    outcome:
      'Avec le Savon contre les fausses promesses et le Parfum de chance pour vendre, les clients sont revenus dès la première semaine et j’ai signé deux contrats durables.',
    rating: 5,
    approved: true,
    displayDate: 'Octobre 2026',
  },
  {
    id: 'temoignage-3',
    authorName: 'Mireille T.',
    city: 'Lyon, France',
    domain: 'guerison',
    beforeSituation:
      'Je souffrais de douleurs chroniques liées à un kyste récidivant et de règles très douloureuses qui perturbaient mon quotidien.',
    outcome:
      'Le suivi traditionnel et la cure complète prescrite par Maître FAWABO ont apaisé mes cycles en un mois et mes derniers examens ont rassuré mon médecin.',
    rating: 5,
    approved: true,
    displayDate: 'Septembre 2026',
  },
  {
    id: 'temoignage-4',
    authorName: 'Sébastien O.',
    city: 'Dakar, Sénégal',
    domain: 'protection',
    beforeSituation:
      'Je subissais des cauchemars répétés et des pertes inexpliquées dans mon atelier malgré tous mes efforts.',
    outcome:
      'Le Savon contre mauvais rêves et la protection des lieux ont immédiatement restauré un sommeil paisible et une atmosphère sereine au travail.',
    rating: 5,
    approved: true,
    displayDate: 'Août 2026',
  },
];

export const DEFAULT_BLOG_POSTS: BlogPostRecord[] = [
  {
    id: 'article-purification-savons-nocturnes',
    authorUid: 'fawabo-master',
    title: 'Rituel de purification lunaire : comment utiliser les savons sacrés',
    category: 'savons_parfums',
    readTimeMinutes: 5,
    excerpt:
      'Découvrez les règles ancestrales de préparation de l’eau, l’orientation des intentions et l’ordre exact des bains pour préserver toute la force de votre savon consacré.',
    content: `Dans la tradition spirituelle transmise par Maître FAWABO, un savon sacré n’est jamais un simple produit d’hygiène : c’est une préparation vivante qui associe le règne végétal, les minéraux et la parole consacrée.

1. Le choix de l’heure et de l’eau
Pour les savons de purification et de défense (contre les esprits de nuit, l’envoûtement ou les mauvais rêves), privilégiez la tombée de la nuit ou les heures précédant minuit. Utilisez une eau propre dans un récipient dédié, jamais mélangée à des produits chimiques industriels.

2. La posture intérieure avant le bain
Avant de toucher l’eau, tenez-vous pieds nus sur le sol, respirez profondément trois fois et formulez clairement votre demande de libération ou d’ouverture. Évitez la colère ou la précipitation.

3. L’application et le séchage naturel
Laissez la mousse agir quelques instants sur le corps, puis rincez avec mesure. Pour les savons d’attirance de bien et de chance, il est recommandé de laisser la peau sécher naturellement à l’air libre afin que l’empreinte énergétique demeure intacte.

4. Ce qu’il faut éviter
Ne prêtez jamais votre savon consacré à une tierce personne et conservez-le à l’abri de l’humidité excessive entre chaque rituel.`,
    published: true,
    imageUrl: IMG_BLOG,
    displayDate: '12 Décembre 2026',
  },
  {
    id: 'article-signes-envoutement-reves',
    authorUid: 'fawabo-master',
    title: 'Reconnaître les attaques nocturnes et retrouver un sommeil protégé',
    category: 'protection',
    readTimeMinutes: 6,
    excerpt:
      'Fatigue soudaine au réveil, rêves récurrents de poursuite ou blocages répétés : comment distinguer un trouble ordinaire d’une oppression spirituelle.',
    content: `Beaucoup de personnes consultent après des mois d’épuisement inexpliqué. Le corps dort, mais l’esprit revient du sommeil plus lourd qu’au coucher.

Les signaux qui doivent alerter :
• Rêves persistants d’alimentation nocturne, de poursuites ou de visites intimes imposées.
• Dégradation subite de la relation de couple ou éloignement incompréhensible des proches.
• Promesses financières ou professionnelles qui s’effondrent systématiquement à la dernière minute.

La démarche de protection en trois temps :
1. Le diagnostic par la consultation : identifier s’il s’agit d’une source extérieure, d’une vulnérabilité du lieu de vie ou d’un lien ancien.
2. La rupture nocturne : bain au savon contre les hommes et femmes de nuit accompagné d’une application de parfum protecteur aux angles du lit.
3. Le scellement du foyer : protection durable de la maison ou de la boutique afin d’empêcher tout retour des nuisances.`,
    published: true,
    imageUrl: IMG_SAVONS,
    displayDate: '28 Novembre 2026',
  },
  {
    id: 'article-retour-affection-harmonie',
    authorUid: 'fawabo-master',
    title: 'Retour d’affection et unions éternelles : la voie du respect mutuel',
    category: 'amour',
    readTimeMinutes: 4,
    excerpt:
      'Pourquoi les rituels d’amour authentiques commencent toujours par l’apaisement des blessures invisibles et la levée des jalousies extérieures.',
    content: `Dans le domaine sentimental, la contrainte brutale ne construit jamais la paix. Les grands rituels d’union de la lignée FAWABO reposent sur l’harmonisation des cœurs et la dissipation des interférences négatives.

Lorsqu’un couple traverse une rupture ou un refroidissement brutal, trois causes reviennent fréquemment lors des lectures :
• L’accumulation de non-dits et de colères non apaisées.
• L’influence de personnes tierces ou d’envies extérieures.
• Des blocages spirituels individuels qui empêchent l’engagement durable.

Le travail de Retour d’Affection rétablit d’abord le calme mental chez les deux partenaires pour permettre une reprise de contact sincère. Le rituel d’Unions Éternelles vient ensuite protéger l’entente et la fidélité sur le long terme.`,
    published: true,
    imageUrl: IMG_AMOUR,
    displayDate: '14 Novembre 2026',
  },
  {
    id: 'article-pharmacopee-racines-fertilite',
    authorUid: 'fawabo-master',
    title: 'Trésors de la phytothérapie traditionnelle : vitalité, fertilité et équilibre',
    category: 'pharmacopee',
    readTimeMinutes: 7,
    excerpt:
      'De la préparation des écorces contre les fibromes et l’azoospermie aux décoctions de vitalité masculine, aperçu d’un savoir botanique ancestral.',
    content: `La guérison traditionnelle africaine repose sur une connaissance minutieuse des racines, des écorces, des sèves et des temps de récolte. Chaque plante possède un rythme propre qui respecte l’équilibre global de l’organisme.

Les piliers de nos préparations :
• La pureté de la récolte : les racines destinées aux cures contre les fibromes, la prostate, le diabète ou la fertilité sont cueillies à maturité et séchées à l’ombre pour préserver leurs principes actifs.
• L’alliance du corps et de l’esprit : certaines affections rebelles (plaies anciennes, pertes d’énergie vitale, troubles chroniques) demandent à la fois une décoction interne rigoureuse et une purification extérieure.
• La posologie personnalisée : chaque consultant reçoit des indications précises adaptées à son âge, son mode de vie et sa sensibilité.`,
    published: true,
    imageUrl: IMG_REMEDES,
    displayDate: '02 Novembre 2026',
  },
];

export const BLOG_CATEGORY_LABELS: Record<BlogCategory, string> = {
  rituels: 'Rituels',
  savons_parfums: 'Savons & Parfums',
  pharmacopee: 'Phytothérapie',
  amour: 'Amour & Unions',
  protection: 'Protection',
};

export const DOMAIN_LABELS: Record<TestimonialDomain, string> = {
  amour: 'Amour & Union',
  guerison: 'Guérison',
  prosperite: 'Chance & Affaires',
  protection: 'Protection',
};
