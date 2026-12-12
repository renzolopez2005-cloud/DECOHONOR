import { ArrowRight } from 'lucide-react';
import { WEB_COMPANY } from './data';

interface AboutSectionProps {
  onNavigateToLanding: (href: string) => void;
}

const PILLARS = [
  {
    index: '01.',
    title: 'Planificación por etapas',
    detail: 'Cronograma claro desde la preparación del soporte hasta la entrega final.',
  },
  {
    index: '02.',
    title: 'Materiales certificados',
    detail: 'Selladores, pinturas lavables, tableros melamine y perfilería de aluminio durable.',
  },
  {
    index: '03.',
    title: 'Comunicación directa',
    detail: 'Seguimiento transparente en obra y comprobantes formales con RUC 20543987949.',
  },
] as const;

export function AboutSection({ onNavigateToLanding }: AboutSectionProps) {
  return (
    <section id="nosotros" className="border-b border-slate-200 bg-[#FAFAFA] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-[#0F766E]">
              Respaldo institucional
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight tracking-tight text-slate-900">
              Sobre Decohonor EIRL
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Somos una empresa dedicada a acabados de construcción en Lima (RUC: 20543987949).
              Trabajamos con planificación por etapas, materiales certificados y comunicación
              directa con cada cliente para entregar obras limpias y duraderas.
            </p>

            <div className="mt-7">
              <a
                href={WEB_COMPANY.heroLandingHref}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateToLanding(
                    'landing.html?utm_source=web&utm_medium=nosotros&utm_campaign=acabados'
                  );
                }}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#115E59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <span>Cotizar Pintura de Interiores</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {PILLARS.map((pillar) => (
                <div key={pillar.index} className="p-6">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    <span className="mr-2 font-mono text-sm font-semibold text-[#0F766E]">
                      {pillar.index}
                    </span>
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
