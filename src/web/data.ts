export interface WebServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaType: 'landing' | 'whatsapp';
  landingHref?: string;
  whatsappContext?: string;
  ga4Source?: string;
}

export interface GuideArticle {
  id: string;
  title: string;
  excerpt: string;
  checklistTitle: string;
  checklistPoints: string[];
  ctaLabel: string;
  landingHref: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WEB_COMPANY = {
  brandName: 'DECOHONOR EIRL',
  legalName: 'Decohonor EIRL',
  ruc: '20543987949',
  heroImage: '/src/assets/images/hero_decoholor_acabados_1797086905275.jpg',
  navLandingHref: 'landing.html?utm_source=web&utm_medium=nav&utm_campaign=acabados',
  heroLandingHref: 'landing.html?utm_source=web&utm_medium=hero&utm_campaign=acabados',
} as const;

export const WEB_SERVICES: WebServiceItem[] = [
  {
    id: 'pintura',
    index: '01.',
    title: 'Pintura de Interiores y Exteriores',
    description:
      'Preparación de superficies, empastado, sellado y aplicación de pintura látex, satinada y epóxica con protección completa de áreas.',
    image: '/src/assets/images/service_pintura_acabados_1797086904957.jpg',
    imageAlt:
      'Muros interiores recién pintados en acabado satinado y mate por Decohonor EIRL en Lima',
    ctaLabel: 'Cotizar paquete de pintura →',
    ctaType: 'landing',
    landingHref: 'landing.html?utm_source=web&utm_medium=servicios&utm_campaign=pintura',
  },
  {
    id: 'melamine',
    index: '02.',
    title: 'Mobiliario y Acabados en Melamine',
    description:
      'Diseño, corte y armado de reposteros de cocina, clósets, escritorios y muebles modulares resistentes a la humedad y el uso diario.',
    image: '/src/assets/images/service_melamine_cocina_1797086905280.jpg',
    imageAlt:
      'Reposteros de cocina y muebles modulares en melamine fabricados e instalados a medida',
    ctaLabel: 'Solicitar asesoría por WhatsApp',
    ctaType: 'whatsapp',
    whatsappContext:
      'Hola Decohonor EIRL, quisiera solicitar asesoría para un proyecto de mobiliario y acabados en melamine.',
    ga4Source: 'web_service_melamine',
  },
  {
    id: 'aluminio',
    index: '03.',
    title: 'Carpintería de Aluminio',
    description:
      'Fabricación e instalación de ventanas corredizas, mamparas de vidrio templado, puertas y divisiones de oficina con sellado hermético.',
    image: '/src/assets/images/service_aluminio_mampara_1797086905482.jpg',
    imageAlt:
      'Mamparas de vidrio templado y cerramientos de aluminio anodizado instalados en oficina y terraza',
    ctaLabel: 'Solicitar asesoría por WhatsApp',
    ctaType: 'whatsapp',
    whatsappContext:
      'Hola Decohonor EIRL, quisiera solicitar asesoría para carpintería de aluminio (mamparas, ventanas o divisiones).',
    ga4Source: 'web_service_aluminio',
  },
];

export const WEB_GUIDES: GuideArticle[] = [
  {
    id: 'guia-pintura',
    title:
      'Cómo elegir pintura para interiores sin descascaramiento ni humedad en tu hogar o proyecto',
    excerpt:
      'Antes de elegir el color, revisa la porosidad del muro, aplica sellador adecuado y diferencia entre acabado mate (disimula imperfecciones) y satinado lavable (ideal para salas y pasadizos).',
    checklistTitle: 'Puntos clave antes de pintar',
    checklistPoints: [
      'Verifica eflorescencia o humedad previa cerca de baños y zócalos antes de empastar.',
      'Aplica sellador acrílico sobre tarrajeo nuevo o resanes para asegurar adherencia uniforme.',
      'Reserva acabados satinados lavables para zonas de tránsito y mate arquitectónico para techos.',
    ],
    ctaLabel: '¿Listo para renovar tus paredes? Cotiza tu paquete de pintura aquí →',
    landingHref: 'landing.html?utm_source=web&utm_medium=blog&utm_campaign=guia_pintura',
  },
  {
    id: 'guia-melamine-aluminio',
    title:
      'Melamine vs. carpintería de aluminio en acabados modernos: qué conviene según el ambiente',
    excerpt:
      'El melamine ofrece calidez y aprovechamiento modular en interiores secos como dormitorios y cocinas; el aluminio garantiza hermeticidad y resistencia estructural en ventanas, terrazas y mamparas.',
    checklistTitle: 'Criterio de selección por ambiente',
    checklistPoints: [
      'Cocinas y baños: utiliza melamine hidrófugo RH (18 mm) con tapacanto PVC sellado.',
      'Terrazas, fachadas y oficinas: prioriza perfiles de aluminio con vidrio templado y felpa hermética.',
      'Coordina la instalación de carpintería después del empastado base y antes del repinte final.',
    ],
    ctaLabel: 'Combina tus acabados con pintura profesional: Solicita tu evaluación →',
    landingHref:
      'landing.html?utm_source=web&utm_medium=blog&utm_campaign=comparativa_materiales',
  },
];

export const WEB_FAQS: FaqItem[] = [
  {
    id: 'faq-cotizar',
    question: '¿Cómo puedo cotizar un servicio de pintura de interiores con Decohonor EIRL?',
    answer:
      'Puedes ingresar a nuestra página de cotización de pintura, elegir entre los paquetes Básico, Estándar o Integral e indicar el metraje aproximado y distrito en Lima para recibir atención por WhatsApp.',
  },
  {
    id: 'faq-comprobantes',
    question: '¿Emiten comprobantes formales para empresas y consorcios?',
    answer:
      'Sí, Decohonor EIRL opera formalmente bajo el RUC 20543987949 y emite factura o boleta electrónica según el requerimiento del cliente.',
  },
  {
    id: 'faq-cuidados',
    question: '¿Qué cuidados debo tener después de pintar mis paredes interiores?',
    answer:
      'Evita limpiar la superficie durante los primeros 7 días de curado; luego utiliza un paño húmedo suave sin abrasivos para conservar el tono y la textura.',
  },
];
