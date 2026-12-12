import { MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppUrl, trackGA4Event } from '../landing/analytics';
import { WEB_FAQS } from './data';

export function FaqSection() {
  return (
    <section id="faq" className="border-b border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#0F766E]">
              Preguntas frecuentes
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight tracking-tight text-slate-900">
              Respuestas claras antes de iniciar tu obra
            </h2>

            <div className="mt-8 rounded-xl border border-slate-200 bg-[#FAFAFA] p-6">
              <p className="text-xs font-semibold tracking-wide text-slate-500">
                Consultas rápidas por foto
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                ¿Tienes dudas sobre el estado de tus paredes o medidas de tu espacio? Envíanos una
                foto por WhatsApp y te orientamos antes de cotizar.
              </p>
              <div className="mt-5">
                <a
                  href={buildGeneralWhatsAppUrl(
                    'Hola Decohonor EIRL, quisiera enviar una foto de mi espacio para recibir orientación antes de cotizar.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackGA4Event('click_whatsapp', { source: 'web_faq_community' })
                  }
                  className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Enviar foto por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-[#FAFAFA]">
              {WEB_FAQS.map((faq, idx) => (
                <article key={faq.id} className="p-6 sm:p-7">
                  <h3 className="font-display text-lg font-semibold leading-snug text-slate-900">
                    <span className="mr-2 font-mono text-sm font-medium text-[#0F766E]">
                      0{idx + 1}.
                    </span>
                    {faq.question}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
