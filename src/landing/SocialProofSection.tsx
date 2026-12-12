import { useState } from 'react';
import { PaintRoller } from 'lucide-react';
import { BEFORE_AFTER_CASES, TESTIMONIALS } from './data';
import type { BeforeAfterCase } from './types';

type ViewMode = 'comparar' | 'antes' | 'despues';

function BeforeAfterCard({ item }: { item: BeforeAfterCase }) {
  const [viewMode, setViewMode] = useState<ViewMode>('comparar');
  const [beforeError, setBeforeError] = useState(false);
  const [afterError, setAfterError] = useState(false);

  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <h3 className="font-display text-lg font-semibold text-slate-900">{item.title}</h3>
          <p className="mt-0.5 text-sm text-slate-600">{item.technicalDetail}</p>
        </div>

        <div
          className="flex shrink-0 items-center gap-1 rounded-lg bg-slate-100 p-1"
          role="group"
          aria-label={`Modo de vista para ${item.title}`}
        >
          {(
            [
              { id: 'comparar', label: 'Comparar' },
              { id: 'antes', label: 'Antes' },
              { id: 'despues', label: 'Después' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setViewMode(tab.id)}
              className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
                viewMode === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-5">
        {viewMode === 'comparar' ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              <div className="relative aspect-[4/3]">
                {!beforeError ? (
                  <img
                    src={item.beforeImage}
                    alt={item.beforeAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setBeforeError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center bg-slate-100 p-4 text-center">
                    <PaintRoller className="mb-2 h-6 w-6 text-slate-500" aria-hidden="true" />
                    <span className="text-xs font-medium text-slate-600">Estado previo</span>
                  </div>
                )}
              </div>
              <figcaption className="border-t border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700">
                Antes · Superficie con desgaste y fisuras
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              <div className="relative aspect-[4/3]">
                {!afterError ? (
                  <img
                    src={item.afterImage}
                    alt={item.afterAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setAfterError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center bg-teal-50/40 p-4 text-center">
                    <PaintRoller className="mb-2 h-6 w-6 text-[#0F766E]" aria-hidden="true" />
                    <span className="text-xs font-medium text-slate-700">Acabado final</span>
                  </div>
                )}
              </div>
              <figcaption className="border-t border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F766E]">
                Después · Acabado uniforme y limpio
              </figcaption>
            </figure>
          </div>
        ) : (
          <figure className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
            <div className="relative aspect-[16/10]">
              {viewMode === 'antes' ? (
                !beforeError ? (
                  <img
                    src={item.beforeImage}
                    alt={item.beforeAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setBeforeError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                    <PaintRoller className="mb-2 h-7 w-7 text-slate-500" aria-hidden="true" />
                    <span className="text-sm font-medium text-slate-600">Vista Antes</span>
                  </div>
                )
              ) : !afterError ? (
                <img
                  src={item.afterImage}
                  alt={item.afterAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setAfterError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                  <PaintRoller className="mb-2 h-7 w-7 text-[#0F766E]" aria-hidden="true" />
                  <span className="text-sm font-medium text-slate-700">Vista Después</span>
                </div>
              )}
            </div>
            <figcaption className="border-t border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800">
              {viewMode === 'antes'
                ? 'Antes · Diagnóstico inicial del muro'
                : 'Después · Entrega final con pintura lavable'}
            </figcaption>
          </figure>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
          <span className="font-medium text-slate-900">{item.packageName}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{item.areaMetric}</span>
          <span aria-hidden="true">·</span>
          <span>{item.durationMetric}</span>
        </div>
      </div>
    </article>
  );
}

export function SocialProofSection() {
  return (
    <section
      data-testid="social-proof-section"
      className="border-b border-slate-200 bg-[#FAFAFA] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#0F766E]">
            Evidencia de obra en Lima
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight tracking-tight text-slate-900">
            Resultados reales en hogares y oficinas de Lima
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Proyectos residenciales y comerciales entregados con acabados limpios y presupuestos
            claros.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {BEFORE_AFTER_CASES.map((item) => (
            <BeforeAfterCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((testimonial) => (
            <blockquote
              key={testimonial.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
            >
              <p className="text-base leading-relaxed text-slate-800">
                “{testimonial.quote}”
              </p>
              <footer className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-slate-100 pt-4 text-sm">
                <cite className="font-display font-semibold not-italic text-slate-900">
                  {testimonial.author}, {testimonial.district}
                </cite>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="text-xs text-slate-500">{testimonial.serviceNote}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
