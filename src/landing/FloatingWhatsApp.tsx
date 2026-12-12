import { MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppUrl, trackGA4Event } from './analytics';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp con Decohonor EIRL"
      onClick={() => trackGA4Event('click_whatsapp', { source: 'floating' })}
      className="fixed bottom-4 right-4 z-40 inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-[#15803D] px-4 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.02] hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] sm:bottom-6 sm:right-6 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
