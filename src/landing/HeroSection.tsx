import { useState } from 'react';
import { ArrowRight, MessageCircle, PaintRoller } from 'lucide-react';
import { buildGeneralWhatsAppUrl, trackGA4Event } from './analytics';
import { COMPANY_INFO } from './data';

interface HeroSectionProps {
  onStartQuote: () => void;
}

export function HeroSection({ onStartQuote }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-[1200px] px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-4 text-xs font-medium tracking-wide text-slate-500">
              Pintura de Interiores · Lima Metropolitana
            </p>

            <h1 className="max-w-2xl font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-slate-900">
              Renueva tus ambientes con pintura de interiores limpia, duradera y sin demoras
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
              Especialistas en acabados de construcción en Lima. Presupuestos transparentes,
              protección total de tus muebles y entrega puntual.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#cotizar"
                onClick={(e) => {
                  e.preventDefault();
                  onStartQuote();
                }}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#115E59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <span>Solicitar cotización en 3 pasos</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackGA4Event('click_whatsapp', { source: 'hero' })}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                <MessageCircle className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                <span>Consultar por WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:min-h-[360px]">
              {!imageError ? (
                <img
                  src={COMPANY_INFO.heroImage}
                  alt="Sala luminosa en Lima renovada con pintura de interiores mate y acabados limpios por Decohonor EIRL"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="aspect-[16/10] h-full w-full object-cover lg:aspect-auto"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-teal-50/40 p-8 text-center">
                  <PaintRoller className="mb-3 h-10 w-10 text-[#0F766E]" aria-hidden="true" />
                  <p className="font-display text-base font-semibold text-slate-900">
                    Acabados de Pintura de Interiores
                  </p>
                  <p className="mt-1 text-sm text-slate-600">Decohonor EIRL · Lima, Perú</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3 sm:gap-8">
          <div className="flex items-baseline justify-between gap-4 sm:block">
            <p className="font-mono text-xs font-medium text-slate-500">01 / Cobertura</p>
            <p className="mt-1 text-sm font-medium text-slate-900">
              Departamentos, casas y oficinas en Lima
            </p>
          </div>
          <div className="flex items-baseline justify-between gap-4 sm:block">
            <p className="font-mono text-xs font-medium text-slate-500">02 / Protección</p>
            <p className="mt-1 text-sm font-medium text-slate-900">
              Cobertura completa de pisos y muebles
            </p>
          </div>
          <div className="flex items-baseline justify-between gap-4 sm:block">
            <p className="font-mono text-xs font-medium text-slate-500">03 / Respaldo Formal</p>
            <p className="mt-1 font-mono text-sm font-medium tabular-nums text-slate-900">
              RUC {COMPANY_INFO.ruc} · Boleta o Factura
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
