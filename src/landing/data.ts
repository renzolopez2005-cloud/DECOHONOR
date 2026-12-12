import type { BeforeAfterCase, PaintingPackage, TestimonialItem } from './types';

export const COMPANY_INFO = {
  brandHeader: 'DECOHONOR EIRL | RUC: 20543987949',
  legalName: 'Decohonor EIRL',
  ruc: '20543987949',
  city: 'Lima, Perú',
  footerSummary:
    'Decohonor EIRL · RUC: 20543987949 · Lima, Perú · Acabados en Construcción (Pintura, Melamine y Carpintería de Aluminio).',
  whatsappNumber: '51999999999',
  campaignDeadlineLabel: '31 de diciembre de 2026',
  heroImage: '/src/assets/images/hero_lima_interior_1797086676136.jpg',
} as const;

export const PAINTING_PACKAGES: PaintingPackage[] = [
  {
    id: 'basico',
    name: 'Paquete Básico',
    subtitle: 'Refrescamiento',
    priceFrom: 550,
    priceLabel: 'Desde S/ 550',
    description:
      'Pintado de muros en buen estado (2 manos), pintura látex estándar y limpieza básica.',
    highlights: [
      'Pintado de muros en buen estado (2 manos)',
      'Pintura látex estándar de marca certificada',
      'Limpieza básica al finalizar la jornada',
    ],
    buttonLabel: 'Elegir Básico',
  },
  {
    id: 'estandar',
    name: 'Paquete Estándar',
    subtitle: 'Protección y Acabado Lavable',
    badgeLabel: 'Más Recomendado',
    priceFrom: 890,
    priceLabel: 'Desde S/ 890',
    description:
      'Resane de fisuras menores, lijado, sellador, 2 manos de pintura lavable y protección total de muebles.',
    highlights: [
      'Resane de fisuras menores y lijado uniforme',
      'Aplicación de sellador y 2 manos de pintura lavable',
      'Protección total de pisos, zócalos y muebles',
    ],
    buttonLabel: 'Elegir Estándar',
    recommended: true,
  },
  {
    id: 'integral',
    name: 'Paquete Integral',
    subtitle: 'Renovación Total',
    priceFrom: 1490,
    priceLabel: 'Desde S/ 1,490',
    description:
      'Empastado completo, sellado, pintura lavable premium en muros y techos, acabados en puertas/zócalos y garantía extendida.',
    highlights: [
      'Empastado completo y sellado profesional',
      'Pintura lavable premium en muros y techos',
      'Acabados en puertas, zócalos y garantía extendida',
    ],
    buttonLabel: 'Elegir Integral',
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'sala-los-olivos',
    title: 'Sala-Comedor en Los Olivos',
    technicalDetail: 'Resane y pintura satinada lavable',
    packageName: 'Paquete Estándar',
    areaMetric: '48 m² intervenidos',
    durationMetric: 'Entregado en 2 días',
    beforeImage: '/src/assets/images/before_sala_los_olivos_1797086678253.jpg',
    afterImage: '/src/assets/images/after_sala_los_olivos_1797086679034.jpg',
    beforeAlt: 'Sala-comedor en Los Olivos antes del resane, con grietas finas y pintura desgastada',
    afterAlt: 'Sala-comedor en Los Olivos después del servicio, con muros lisos en pintura satinada lavable',
  },
  {
    id: 'oficina-miraflores',
    title: 'Oficina Comercial en Miraflores',
    technicalDetail: 'Empastado completo y acabado mate arquitectónico',
    packageName: 'Paquete Integral',
    areaMetric: '85 m² intervenidos',
    durationMetric: 'Entregado en 3 días',
    beforeImage: '/src/assets/images/before_oficina_miraflores_1797086678282.jpg',
    afterImage: '/src/assets/images/after_oficina_miraflores_1797086678177.jpg',
    beforeAlt: 'Oficina en Miraflores antes del pintado, con parches de masilla y desgaste en muros',
    afterAlt: 'Oficina en Miraflores después del pintado integral, con acabado mate uniforme y zócalos limpios',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'carlos-san-miguel',
    quote:
      'Cumplieron el plazo acordado y dejaron todo limpio al terminar. El acabado de la sala quedó parejo.',
    author: 'Carlos M.',
    district: 'San Miguel',
    serviceNote: 'Pintura de sala-comedor · Paquete Estándar',
  },
  {
    id: 'andrea-surco',
    quote:
      'Nos explicaron qué tipo de sellador necesitaba la pared antes de cotizar. Muy ordenados.',
    author: 'Andrea R.',
    district: 'Surco',
    serviceNote: 'Acondicionamiento de oficina · Paquete Integral',
  },
];

export const LIMA_DISTRICTS: string[] = [
  'Miraflores',
  'Santiago de Surco',
  'San Isidro',
  'San Miguel',
  'San Borja',
  'Los Olivos',
  'Jesús María',
  'Magdalena del Mar',
  'Pueblo Libre',
  'Lince',
  'La Molina',
  'Barranco',
  'Surquillo',
  'Chorrillos',
  'San Martín de Porres',
  'Otro distrito de Lima',
];

export const AREA_QUICK_PRESETS: string[] = [
  '35 m² / 2 ambientes',
  '60 m² / 3 ambientes',
  '95 m² / Departamento completo',
];
