export type PageId =
  | 'accueil'
  | 'savons-parfums'
  | 'pharmacopee'
  | 'amour'
  | 'consultation'
  | 'temoignages'
  | 'blog';

export type RemedyCategory = 'savons' | 'parfums' | 'medicaments' | 'amour';

export type PharmacopeeGroup =
  | 'protection'
  | 'fertilite'
  | 'vitalite'
  | 'metabolisme'
  | 'soins';

export interface RemedyItem {
  id: string;
  name: string;
  category: RemedyCategory;
  categoryLabel: string;
  subGroup?: PharmacopeeGroup;
  subtitle: string;
  description: string;
  usageRitual: string;
  ingredients: string;
  durationCure: string;
  precautions: string;
  priceFcfa: number;
  format: string;
  imageUrl: string;
}

export interface CartItem extends RemedyItem {
  quantity: number;
}

export type ConsultationType =
  | 'voyance'
  | 'amour'
  | 'guerison'
  | 'protection'
  | 'prosperite';

export type ConsultationMode = 'en_ligne' | 'presentiel';

export type PaymentMethod = 'carte_bancaire' | 'mobile_money' | 'paypal';

export type ConsultationStatus = 'confirmee' | 'terminee' | 'annulee';

export interface ConsultationRecord {
  id: string;
  userId: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  birthDate: string;
  consultationType: ConsultationType;
  mode: ConsultationMode;
  appointmentDate: string;
  timeSlot: string;
  situationNotes: string;
  selectedRemedies: string[];
  totalAmountFcfa: number;
  paymentMethod: PaymentMethod;
  paymentProvider: string;
  paymentReference: string;
  paymentStatus: 'paye' | 'en_attente';
  status: ConsultationStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type TestimonialDomain = 'amour' | 'guerison' | 'prosperite' | 'protection';

export interface TestimonialRecord {
  id: string;
  authorUid: string;
  authorName: string;
  city: string;
  domain: TestimonialDomain;
  beforeSituation: string;
  outcome: string;
  rating: number;
  approved: boolean;
  createdAt?: unknown;
  displayDate?: string;
}

export type BlogCategory =
  | 'rituels'
  | 'savons_parfums'
  | 'pharmacopee'
  | 'amour'
  | 'protection';

export interface BlogPostRecord {
  id: string;
  authorUid: string;
  title: string;
  category: BlogCategory;
  readTimeMinutes: number;
  excerpt: string;
  content: string;
  published: boolean;
  imageUrl?: string;
  displayDate?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}
