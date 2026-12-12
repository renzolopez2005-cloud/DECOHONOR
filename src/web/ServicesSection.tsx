import { useState } from 'react';
import { ArrowRight, Layers, MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppUrl, trackGA4Event } from '../landing/analytics';
import { WEB_SERVICES } from './data';
import type { WebServiceItem } from './data';

interface ServicesSectionProps {
  onNavigateToLanding: (href: string) => void;
}

function ServiceCard({
  service,
  onNavigateToLanding,
}: {
  service: WebServiceItem;
  onNavigateToLanding: (href: string) => void;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div>
        <div className="relative aspect-[4/3] border-b border-slate-200 bg-slate-100">
          {!imageError ? (
            <img
              src={service.image}
              alt={service.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center bg-slate-100 p-6 text-center">
              <Layers className="mb-2 h-8 w-8 text-[#0F766E]" aria-hidden="true" />
              <p className="font-display text-sm font-semibold text-slate-900">{service.title}</p>
            </div>
          )}
        </div>

        <div className="p-6">
          <p className="font-mono text-xs font-medium text-[#0F766E]">{service.index}</p>
          <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900">{service.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.description}</p>
        </div>
      </div>

      <div className="border-t border-slate-100 px-6 py-4">
        {service.ctaType === 'landing' && service.landingHref ? (
          <a
            href={service.landingHref}
            onClick={(e) => {
              e.preventDefault();
              onNavigateToLanding(service.landingHref!);
            }}
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#115E59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            <span>{service.ctaLabel.replace(' →', '')}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        ) : (
          <a
            href={buildGeneralWhatsAppUrl(service.whatsappContext)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackGA4Event('click_whatsapp', {
                source: service.ga4Source ?? 'web_service',
                service_id: service.id,
              })
            }
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            <MessageCircle className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
            <span>{service.ctaLabel}</span>
          </a>
        )}
      </div>
    </article>
  );
}

export function ServicesSection({ onNavigateToLanding }: ServicesSectionProps) {
  return (
    <section id="servicios" className="border-b border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#0F766E]">
            Catálogo de especialidades
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight tracking-tight text-slate-900">
            Nuestros 3 servicios de acabados en construcción
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Ejecución técnica en pintura arquitectónica, mobiliario en melamine y carpintería de
            aluminio para viviendas, oficinas y locales comerciales en Lima.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {WEB_SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onNavigateToLanding={onNavigateToLanding}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
