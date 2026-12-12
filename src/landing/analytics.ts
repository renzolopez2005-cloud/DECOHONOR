import { COMPANY_INFO, PAINTING_PACKAGES } from './data';
import type { QuoteFormState } from './types';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
  }
}

export type GA4EventName = 'click_whatsapp' | 'select_package' | 'generate_lead';

export function getUtmAttribution(): Record<string, string> {
  if (typeof window === 'undefined') {
    return {};
  }
  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
    const val = params.get(key);
    if (val) {
      utm[key] = val;
    }
  }
  return utm;
}

export function trackGA4Event(
  eventName: GA4EventName,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') {
    return;
  }

  const utm = getUtmAttribution();
  const payload = {
    event: eventName,
    currency: 'PEN',
    ...utm,
    ...params,
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  } else {
    window.dataLayer = [payload];
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, { ...utm, ...params });
  }

  console.info('[GA4 dataLayer]', eventName, payload);
  window.dispatchEvent(new CustomEvent('ga4_event', { detail: payload }));
}

export function buildGeneralWhatsAppUrl(contextNote?: string): string {
  const defaultMessage =
    contextNote ||
    'Hola Decohonor EIRL, quisiera solicitar una cotización para pintura de interiores en Lima.';
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`;
}

export function buildQuoteWhatsAppUrl(form: QuoteFormState): string {
  const selectedPkg = PAINTING_PACKAGES.find((pkg) => pkg.id === form.packageId);
  const districtValue =
    form.district === 'Otro distrito de Lima' && form.customDistrict.trim()
      ? form.customDistrict.trim()
      : form.district;
  const modalityLabel =
    form.modality === 'whatsapp_visita'
      ? 'Visita técnica y cotización detallada por WhatsApp'
      : 'Cotización referencial por correo electrónico';

  const lines = [
    'Hola Decohonor EIRL, acabo de registrar mi solicitud de cotización:',
    `• Paquete elegido: ${selectedPkg?.name ?? form.packageId} (${selectedPkg?.priceLabel ?? ''})`,
    `• Área / ambientes: ${form.areaInput.trim()}`,
    `• Nombre: ${form.fullName.trim()}`,
    `• Distrito: ${districtValue}`,
    `• Celular / WhatsApp: ${form.phone.trim()}`,
    `• Modalidad: ${modalityLabel}`,
  ];

  if (form.modality === 'correo_referencial' && form.email.trim()) {
    lines.push(`• Correo: ${form.email.trim()}`);
  }

  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
