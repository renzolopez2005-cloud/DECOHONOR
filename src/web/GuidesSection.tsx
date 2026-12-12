import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { WEB_GUIDES } from './data';

interface GuidesSectionProps {
  onNavigateToLanding: (href: string) => void;
}

export function GuidesSection({ onNavigateToLanding }: GuidesSectionProps) {
  const [expandedGuides, setExpandedGuides] = useState<Record<string, boolean>>({});

  const toggleGuide = (id: string) => {
    setExpandedGuides((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="guias" className="border-b border-slate-200 bg-[#FAFAFA] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-[#0F766E]">
            Guías técnicas y recomendaciones
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight tracking-tight text-slate-900">
            Guías prácticas para planificar tus acabados sin sobrecostos
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {WEB_GUIDES.map((guide, idx) => {
            const isExpanded = Boolean(expandedGuides[guide.id]);

            return (
              <article
                key={guide.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-medium text-[#0F766E]">
                      0{idx + 1}.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Guía práctica</span>
                    <span aria-hidden="true">·</span>
                    <span>Lectura rápida</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold leading-snug text-slate-900">
                    {guide.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {guide.excerpt}
                  </p>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => toggleGuide(guide.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 underline-offset-4 hover:text-[#0F766E] hover:underline"
                    >
                      <span>
                        {isExpanded ? 'Ocultar lista técnica' : 'Ver lista técnica rápida'}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="mt-3 rounded-lg border border-slate-200 bg-[#FAFAFA] p-4">
                        <p className="text-xs font-semibold text-slate-900">
                          {guide.checklistTitle}
                        </p>
                        <ul className="mt-2 space-y-2">
                          {guide.checklistPoints.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E]"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-5">
                  <a
                    href={guide.landingHref}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateToLanding(guide.landingHref);
                    }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] underline-offset-4 transition-colors hover:text-[#115E59] hover:underline"
                  >
                    <span>{guide.ctaLabel.replace(' →', '')}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
