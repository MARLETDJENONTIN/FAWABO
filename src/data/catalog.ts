import type {
  BlogCategory,
  BlogPostRecord,
  ConsultationType,
  RemedyCategory,
  RemedyItem,
  TestimonialDomain,
  TestimonialRecord,
} from '../types';

export const IMG_HERO = '/src/assets/images/hero_fawabo_sanctuary_1797314905087.jpg';
export const IMG_SAVONS = '/src/assets/images/savons_sacres_collection_1797314904091.jpg';
export const IMG_PARFUMS = '/src/assets/images/parfums_rituels_flacons_1797314904596.jpg';
export const IMG_REMEDES = '/src/assets/images/remedes_traditionnels_apothecary_1797314907818.jpg';
export const IMG_AMOUR = '/src/assets/images/amour_rituel_union_1797314904651.jpg';
export const IMG_BLOG = '/src/assets/images/blog_rituel_purification_1797314905795.jpg';

export const CATEGORY_LABELS: Record<RemedyCategory, string> = {
  savons: 'Savons Sacrés',
  parfums: 'Parfums Rituels',
  medicaments: 'Médicaments Traditionnels',
  amour: 'Côté Amour',
};

export const CONSULTATION_OPTIONS: {
  id: ConsultationType;
  label: string;
  priceFcfa: number;
  duration: string;
  summary: string;
}[] = [
  {
    id: 'voyance',
    label: 'Voyance & Lecture Spirituelle',
    priceFcfa: 25000,
    duration: '45 min',
    summary:
      'Consultation complète par les cauris et lecture astrale pour éclairer votre chemin et déceler les blocages invisibles.',
  },
  {
    id: 'amour',
    label: 'Retour d’affection & Union Éternelle',
    priceFcfa: 35000,
    duration: '60 min',
    summary:
      'Analyse du lien affectif, réconciliation des cœurs et prescription d’un rituel d’harmonisation durable.',
  },
  {
    id: 'guerison',
    label: 'Guérison & Pharmacopée Ancestrale',
    priceFcfa: 25000,
    duration: '45 min',
    summary:
      'Bilan traditionnel ciblé et préparation personnalisée à base de racines, écorces et plantes médicinales.',
  },
  {
    id: 'protection',
    label: 'Désenvoûtement & Protection Totale',
    priceFcfa: 30000,
    duration: '50 min',
    summary:
      'Purification contre la sorcellerie, les esprits de nuit, les blocages persistants et sécurisation des lieux.',
  },
  {
    id: 'prosperite',
    label: 'Ouverture d’Affaires & Chance',
    priceFcfa: 25000,
    duration: '45 min',
    summary:
      'Déblocage financier, attraction de clientèle et consécration de savons ou parfums d’ouverture.',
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
    priceFcfa: 15000,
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
    priceFcfa: 18000,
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
    priceFcfa: 15000,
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
    priceFcfa: 15000,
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
    priceFcfa: 22000,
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
    priceFcfa: 18000,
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
    priceFcfa: 20000,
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
    priceFcfa: 20000,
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
    priceFcfa: 22000,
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
    priceFcfa: 20000,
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
    priceFcfa: 25000,
    format: 'Flacon consacré 50 ml',
    imageUrl: IMG_PARFUMS,
  },

  // ── 03. LES MÉDICAMENTS TRADITIONNELS (20) ──────────────────────────────────
  {
    id: 'med-ejaculation-precoce',
    name: 'Lutte contre l’éjaculation précoce',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Endurance intime · Équilibre nerveux',
    description:
      'Décoction concentrée d’écorces et de racines fortifiantes visant à restaurer le contrôle, la sérénité physique et l’endurance durable.',
    usageRitual:
      'Une cuillerée matin et soir dans de l’eau tiède ou du miel pur pendant 21 jours.',
    priceFcfa: 25000,
    format: 'Préparation 500 ml + poudre',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-allongement-penis',
    name: 'Allongement de pénis',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Cure naturelle · Volume & vigueur',
    description:
      'Association d’huile végétale médicinale et de poudre de racines ancestrales agissant en synergie pour stimuler les tissus et renforcer la fermeté.',
    usageRitual:
      'Massage externe quotidien associé à une prise interne matinale selon le protocole joint.',
    priceFcfa: 30000,
    format: 'Kit complet 30 jours',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-hemorroides',
    name: 'Hémorroïdes',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Apaisement rapide · Voie interne & externe',
    description:
      'Remède traditionnel combinant tisane astringente et baume apaisant pour soulager les inflammations, saignements et douleurs hémorroïdaires internes ou externes.',
    usageRitual:
      'Infusion tiède deux fois par jour et application locale du baume après toilette.',
    priceFcfa: 20000,
    format: 'Tisane + Baume 150g',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-maux-ventre',
    name: 'Tous les maux de ventre',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Confort digestif · Coliques & ulcères',
    description:
      'Préparation à large spectre apaisant ballonnements, spasmes gastriques, brûlures d’estomac et troubles intestinaux chroniques.',
    usageRitual:
      'Un verre d’infusion tiède avant les deux principaux repas pendant 14 jours.',
    priceFcfa: 18000,
    format: 'Flacon d’élixir 500 ml',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-maux-tete',
    name: 'Tous les maux de tête',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Migraines rebelles · Libération crânienne',
    description:
      'Synergie de plantes calmantes et d’inhalation aromatique traditionnelle pour soulager les céphalées tenaces, tensions nerveuses et migraines persistantes.',
    usageRitual:
      'Friction douce sur les tempes et infusion apaisante en fin de journée.',
    priceFcfa: 18000,
    format: 'Poudre + Huile 100 ml',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-fibrome-kyste',
    name: 'Fibrome et kyste',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Pharmacopée féminine · Résorption naturelle',
    description:
      'Traitement de fond à base d’écorces sélectionnées pour soutenir l’organisme dans la réduction progressive des fibromes utérins et kystes ovariens.',
    usageRitual:
      'Cure rigoureuse de 30 à 45 jours avec suivi personnalisé par Maître FAWABO.',
    priceFcfa: 35000,
    format: 'Cure complète 3 flacons',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-epilepsie',
    name: 'Épilepsie',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Stabilisation nerveuse · Volet médicinal & spirituel',
    description:
      'Accompagnement ancestral visant à espacer et calmer les crises grâce à des préparations végétales apaisantes et une protection spirituelle dédiée.',
    usageRitual:
      'Posologie progressive adaptée lors de la consultation préalable obligatoire.',
    priceFcfa: 40000,
    format: 'Protocole sur mesure',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-paralysie',
    name: 'Contre paralysie',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Réactivation musculaire · Soin profond',
    description:
      'Baumes chauffants de racines rares et décoctions stimulantes destinés à favoriser la récupération nerveuse et la mobilité des membres affaiblis.',
    usageRitual:
      'Frictions quotidiennes des zones concernées accompagnées de bains de vapeur aux plantes.',
    priceFcfa: 40000,
    format: 'Kit friction + décoction',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-protection-lieux',
    name: 'Protection de lieux de travail, boutique ou maison',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Sanctuarisation · Contre vol, feu & jalousie',
    description:
      'Préparation protectrice scellée pour sécuriser durablement habitations, commerces, ateliers et bureaux contre les intrusions physiques et spirituelles.',
    usageRitual:
      'Aspersion aux quatre angles du lieu et placement du talisman végétal au seuil d’entrée.',
    priceFcfa: 30000,
    format: 'Coffret de protection',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-abces',
    name: 'Abcès',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Drainage naturel · Cicatrisation rapide',
    description:
      'Cataplasme végétal purifiant permettant d’assécher, de drainer et d’apaiser rapidement les abcès cutanés et furoncles récidivants.',
    usageRitual:
      'Application locale en cataplasme tiède deux fois par jour jusqu’à résorption complète.',
    priceFcfa: 16000,
    format: 'Pot de pâte végétale 200g',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-regles-douloureuses',
    name: 'Règle douloureuse',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Cycle harmonieux · Anti-spasmes naturel',
    description:
      'Infusion traditionnelle féminine régulant le flux menstruel, calmant les crampes pelviennes sévères et purifiant l’appareil reproducteur.',
    usageRitual:
      'Débuter 5 jours avant le cycle et poursuivre pendant les premiers jours des menstrues.',
    priceFcfa: 18000,
    format: 'Sachet plantes + élixir',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-envoutement',
    name: 'Contre envoûtement quelconque',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Désenvoûtement intégral · Libération',
    description:
      'Préparation de rupture majeure qui dissout les sorts, nœuds occultes, blocages mystiques et malchances persistantes quelle qu’en soit l’origine.',
    usageRitual:
      'Prise interne de purification combinée à un bain de rupture de 3 nuits.',
    priceFcfa: 32000,
    format: 'Coffret purification totale',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-femmes-steriles',
    name: 'Femmes stériles',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Fertilité féminine · Préparation matricielle',
    description:
      'Remède ancestral dédié aux femmes rencontrant des difficultés à concevoir : nettoie les trompes, harmonise l’ovulation et fortifie la matrice.',
    usageRitual:
      'Protocole de 40 jours débuté après les règles avec suivi attentif du Maître.',
    priceFcfa: 38000,
    format: 'Cure fertilité 40 jours',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-azoospermies',
    name: 'Azoospermies',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Fertilité masculine · Régénération',
    description:
      'Formule concentrée de racines rares et de sèves végétales destinée à stimuler la spermatogenèse, la mobilité et la vitalité reproductive masculine.',
    usageRitual:
      'Prise quotidienne matin et soir durant 45 jours dans du miel naturel.',
    priceFcfa: 38000,
    format: 'Cure masculine 45 jours',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-sorcellerie',
    name: 'Contre la sorcellerie',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Défense souveraine · Renvoi des attaques',
    description:
      'Armure spirituelle et médicinale protégeant l’individu et sa lignée contre les attaques nocturnes, poisons subtils et persécutions occultes.',
    usageRitual:
      'Poudre protectrice à consommer selon les jours sacrés et bain d’enceinte protectrice.',
    priceFcfa: 35000,
    format: 'Préparation blindée',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-plaie-incurable',
    name: 'Plaie incurable',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Régénération tissulaire · Plaies anciennes',
    description:
      'Poudre d’écorces cicatrisantes et lotion antiseptique traditionnelle conçues pour assécher et refermer les plaies chroniques ou d’origine mystique.',
    usageRitual:
      'Nettoyage avec la lotion végétale puis saupoudrage stérile chaque matin et soir.',
    priceFcfa: 25000,
    format: 'Lotion + Poudre 200g',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-diabete',
    name: 'Contre diabète',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Équilibre glycémique · Soutien métabolique',
    description:
      'Décoction amère de plantes ancestrales contribuant à réguler naturellement le taux de sucre, réduire la fatigue et soutenir la fonction pancréatique.',
    usageRitual:
      'Un demi-verre matin et soir en accompagnement d’une hygiène alimentaire équilibrée.',
    priceFcfa: 28000,
    format: 'Cure 1 mois (2 litres)',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-prostate',
    name: 'Contre prostate',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Confort urinaire · Décongestion naturelle',
    description:
      'Préparation ciblée pour réduire l’inflammation prostatique, apaiser les envies fréquentes nocturnes et restaurer un jet urinaire fluide.',
    usageRitual:
      'Cure de 30 jours à raison de deux prises tièdes quotidiennes.',
    priceFcfa: 28000,
    format: 'Cure 30 jours',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-perte-blanche',
    name: 'Perte Blanche',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Purification intime · Flore équilibrée',
    description:
      'Infusion purifiante et décoction de toilette intime douce éliminant les pertes abondantes, démangeaisons et déséquilibres internes.',
    usageRitual:
      'Prise orale le matin et bain de siège tiède le soir pendant 14 jours.',
    priceFcfa: 18000,
    format: 'Kit interne & externe',
    imageUrl: IMG_REMEDES,
  },
  {
    id: 'med-renforcer-sexe',
    name: 'Renforcer le sexe',
    category: 'medicaments',
    categoryLabel: 'Médicaments Traditionnels',
    subtitle: 'Puissance vitale · Énergie & fermeté',
    description:
      'Tonique ancestral puissant ravivant la libido, la fermeté et la vigueur générale chez l’homme comme chez la femme sans effet secondaire brutal.',
    usageRitual:
      'Une cuillerée diluée dans de l’eau chaude ou du lait tiède 3 fois par semaine.',
    priceFcfa: 24000,
    format: 'Pot de poudre royale 250g',
    imageUrl: IMG_REMEDES,
  },

  // ── 04. CÔTÉ AMOUR (2) ───────────────────────────────────────────────────────
  {
    id: 'amour-retour-affection',
    name: 'Retour d’affection',
    category: 'amour',
    categoryLabel: 'Côté Amour',
    subtitle: 'Réconciliation · Réveil des sentiments sincères',
    description:
      'Rituel ancestral doux et puissant conduit par Maître FAWABO pour apaiser les tensions, dissiper les malentendus ou tiers nuisibles et ramener l’être aimé avec sincérité.',
    usageRitual:
      'Nécessite une consultation préalable avec les prénoms complets afin d’aligner le travail spirituel sur votre situation.',
    priceFcfa: 45000,
    format: 'Travail rituel complet',
    imageUrl: IMG_AMOUR,
  },
  {
    id: 'amour-unions-eternelles',
    name: 'Unions éternelles',
    category: 'amour',
    categoryLabel: 'Côté Amour',
    subtitle: 'Scellement du couple · Fidélité & harmonie',
    description:
      'Cérémonie spirituelle de consolidation protégeant le foyer contre la séparation, l’infidélité et les jalousies extérieures afin de bâtir une union durable.',
    usageRitual:
      'Inclut l’alignement astral des deux partenaires, la bougie consacrée et le talisman de foyer.',
    priceFcfa: 55000,
    format: 'Cérémonie & scellement',
    imageUrl: IMG_AMOUR,
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialRecord[] = [
  {
    id: 'temoignage-1',
    authorUid: 'verified-client-1',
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
    authorUid: 'verified-client-2',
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
    authorUid: 'verified-client-3',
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
    authorUid: 'verified-client-4',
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
    title: 'Trésors de la pharmacopée traditionnelle : vitalité, fertilité et équilibre',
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
  pharmacopee: 'Pharmacopée',
  amour: 'Amour & Unions',
  protection: 'Protection',
};

export const DOMAIN_LABELS: Record<TestimonialDomain, string> = {
  amour: 'Amour & Union',
  guerison: 'Guérison',
  prosperite: 'Chance & Affaires',
  protection: 'Protection',
};

export function formatFcfa(amount: number): string {
  return `${amount.toLocaleString('fr-FR')} FCFA`;
}

export function formatEurApprox(amountFcfa: number): string {
  const eur = Math.round(amountFcfa / 655.957);
  return `≈ ${eur} €`;
}
