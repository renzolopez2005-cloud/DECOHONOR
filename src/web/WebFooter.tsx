import { useState } from 'react';
import { X } from 'lucide-react';
import { WEB_COMPANY } from './data';

interface WebFooterProps {
  onNavigateToLanding: (href: string) => void;
}

export function WebFooter({ onNavigateToLanding }: WebFooterProps) {
  const [legalModalOpen, setLegalModalOpen] = useState(false);

  return (
    <>
      <footer className="bg-[#0F172A] py-9 text-slate-300">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-xs leading-relaxed sm:text-sm">
            {WEB_COMPANY.legalName} · RUC: {WEB_COMPANY.ruc} · Pintura, Melamine y Carpintería de
            Aluminio en Lima ·{' '}
            <button
              type="button"
              onClick={() => setLegalModalOpen(true)}
              className="font-medium text-white underline underline-offset-4 hover:text-teal-200"
            >
              Política de Privacidad y Términos
            </button>
            .
          </p>

          <a
            href="landing.html?utm_source=web&utm_medium=footer&utm_campaign=acabados"
            onClick={(e) => {
              e.preventDefault();
              onNavigateToLanding(
                'landing.html?utm_source=web&utm_medium=footer&utm_campaign=acabados'
              );
            }}
            className="shrink-0 whitespace-nowrap text-xs font-semibold text-teal-200 underline-offset-4 hover:text-white hover:underline sm:text-sm"
          >
            Cotizar Pintura de Interiores
          </a>
        </div>
      </footer>

      {legalModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
        >
          <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 text-slate-800 shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2
                  id="legal-modal-title"
                  className="font-display text-lg font-bold text-slate-900"
                >
                  Política de Privacidad y Términos
                </h2>
                <p className="mt-0.5 font-mono text-xs text-slate-500">
                  Decohonor EIRL · RUC {WEB_COMPANY.ruc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLegalModalOpen(false)}
                aria-label="Cerrar ventana"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600">
              <div>
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  1. Protección de Datos Personales
                </h3>
                <p className="mt-1">
                  Los datos proporcionados en nuestras solicitudes de cotización (nombre,
                  distrito, teléfono y correo electrónico) se utilizan exclusivamente para elaborar
                  presupuestos técnicos y coordinar visitas de evaluación en Lima Metropolitana.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  2. Presupuestos y Condiciones del Servicio
                </h3>
                <p className="mt-1">
                  Los precios referenciales de pintura de interiores están sujetos a verificación de
                  metraje real, estado del muro y altura durante la inspección técnica. Todos los
                  servicios cuentan con emisión formal de factura o boleta electrónica bajo el RUC{' '}
                  {WEB_COMPANY.ruc}.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setLegalModalOpen(false)}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
