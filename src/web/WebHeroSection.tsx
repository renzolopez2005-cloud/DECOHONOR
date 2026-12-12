import { useState } from 'react';
import { ArrowDown, ArrowRight, Building2 } from 'lucide-react';
import { WEB_COMPANY } from './data';

interface WebHeroSectionProps {
  onNavigateToLanding: (href: string) => void;
}

export function WebHeroSection({ onNavigateToLanding }: WebHeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="inicio" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-[1200px] px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-4 text-xs font-medium tracking-wide text-slate-500">
              Decohonor EIRL · Lima, Perú
            </p>

            <h1 className="max-w-2xl font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-slate-900">
              Acabados en construcción en Lima: Pintura, Melamine y Carpintería de Aluminio
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
              Transformamos viviendas, oficinas y locales comerciales con ejecución técnica,
              materiales durables y cumplimiento formal.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={WEB_COMPANY.heroLandingHref}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateToLanding(WEB_COMPANY.heroLandingHref);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#115E59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <span>Cotizar Pintura de Interiores</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#servicios"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                <span>Ver todos los servicios</span>
                <ArrowDown className="h-4 w-4 text-slate-500" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:min-h-[360px]">
              {!imageError ? (
                <img
                  src={WEB_COMPANY.heroImage}
                  alt="Espacio moderno en Lima con pintura de interiores, muebles en melamine y mampara de aluminio instalados por Decohonor EIRL"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="aspect-[16/10] h-full w-full object-cover lg:aspect-auto"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-teal-50/40 p-8 text-center">
                  <Building2 className="mb-3 h-10 w-10 text-[#0F766E]" aria-hidden="true" />
                  <p className="font-display text-base font-semibold text-slate-900">
                    Acabados Integrales en Construcción
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Pintura · Melamine · Carpintería de Aluminio
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3 sm:gap-8">
          <div>
            <p className="font-mono text-xs font-medium text-slate-500">01 / Especialidades</p>
            <p className="mt-1 text-sm font-medium text-slate-900">
              Pintura, Melamine a medida y Aluminio
            </p>
          </div>
          <div>
            <p className="font-mono text-xs font-medium text-slate-500">02 / Alcance</p>
            <p className="mt-1 text-sm font-medium text-slate-900">
              Proyectos residenciales, oficinas y comercios
            </p>
          </div>
          <div>
            <p className="font-mono text-xs font-medium text-slate-500">03 / Formalidad</p>
            <p className="mt-1 font-mono text-sm font-medium tabular-nums text-slate-900">
              RUC {WEB_COMPANY.ruc} · Factura y Boleta
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
