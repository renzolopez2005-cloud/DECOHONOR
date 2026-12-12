export type PackageId = 'basico' | 'estandar' | 'integral';

export type AttentionModality = 'whatsapp_visita' | 'correo_referencial';

export interface PaintingPackage {
  id: PackageId;
  name: string;
  subtitle: string;
  badgeLabel?: string;
  priceFrom: number;
  priceLabel: string;
  description: string;
  highlights: string[];
  buttonLabel: string;
  recommended?: boolean;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  technicalDetail: string;
  packageName: string;
  areaMetric: string;
  durationMetric: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  district: string;
  serviceNote: string;
}

export interface QuoteFormState {
  packageId: PackageId;
  areaInput: string;
  fullName: string;
  district: string;
  customDistrict: string;
  phone: string;
  email: string;
  modality: AttentionModality;
}
