import { useState, type FormEvent } from 'react';
import { CalendarCheck2, CheckCircle2, MessageCircle, RotateCcw } from 'lucide-react';
import { buildQuoteWhatsAppUrl, trackGA4Event } from './analytics';
import {
  AREA_QUICK_PRESETS,
  COMPANY_INFO,
  LIMA_DISTRICTS,
  PAINTING_PACKAGES,
} from './data';
import type { AttentionModality, PackageId, QuoteFormState } from './types';

interface QuoteFormSectionProps {
  selectedPackageId: PackageId;
  onChangePackageId: (id: PackageId) => void;
}

interface FormErrors {
  areaInput?: string;
  fullName?: string;
  district?: string;
  customDistrict?: string;
  phone?: string;
  email?: string;
}

export function QuoteFormSection({
  selectedPackageId,
  onChangePackageId,
}: QuoteFormSectionProps) {
  const [areaInput, setAreaInput] = useState('');
  const [fullName, setFullName] = useState('');
  const [district, setDistrict] = useState('');
  const [customDistrict, setCustomDistrict] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [modality, setModality] = useState<AttentionModality>('whatsapp_visita');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedQuote, setSubmittedQuote] = useState<QuoteFormState | null>(null);

  const activePackage =
    PAINTING_PACKAGES.find((pkg) => pkg.id === selectedPackageId) ?? PAINTING_PACKAGES[1];

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!areaInput.trim()) {
      nextErrors.areaInput = 'Indica el metraje aproximado (m²) o número de ambientes.';
    }
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Ingresa tu nombre completo.';
    }
    if (!district) {
      nextErrors.district = 'Selecciona tu distrito en Lima.';
    } else if (district === 'Otro distrito de Lima' && customDistrict.trim().length < 2) {
      nextErrors.customDistrict = 'Especifica el nombre de tu distrito.';
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      nextErrors.phone = 'Ingresa un celular o WhatsApp válido de 9 dígitos.';
    }

    if (modality === 'correo_referencial') {
      const emailTrimmed = email.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed);
      if (!emailValid) {
        nextErrors.email = 'Ingresa un correo electrónico válido para enviarte la cotización.';
      }
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const snapshot: QuoteFormState = {
      packageId: selectedPackageId,
      areaInput: areaInput.trim(),
      fullName: fullName.trim(),
      district,
      customDistrict: customDistrict.trim(),
      phone: phone.trim(),
      email: email.trim(),
      modality,
    };

    const resolvedDistrict =
      district === 'Otro distrito de Lima' && customDistrict.trim()
        ? customDistrict.trim()
        : district;

    trackGA4Event('generate_lead', {
      package_id: selectedPackageId,
      package_name: activePackage.name,
      starting_price: activePackage.priceFrom,
      area: snapshot.areaInput,
      district: resolvedDistrict,
      attention_modality: modality,
    });

    setSubmittedQuote(snapshot);
  };

  const handleReset = () => {
    setSubmittedQuote(null);
    setErrors({});
  };

  const resolvedSubmittedDistrict = submittedQuote
    ? submittedQuote.district === 'Otro distrito de Lima' && submittedQuote.customDistrict
      ? submittedQuote.customDistrict
      : submittedQuote.district
    : '';

  return (
    <section id="cotizar" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#0F766E]">
              Cotización directa · 3 pasos
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight tracking-tight text-slate-900">
              Cotiza tu servicio en menos de 1 minuto
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Completa estos tres pasos breves y recibe una evaluación clara con el detalle técnico
              para tus muros, sellado y pintura.
            </p>

            <div className="mt-8 rounded-xl border border-slate-200 bg-[#FAFAFA] p-6">
              <p className="text-xs font-medium text-slate-500">Paquete seleccionado</p>
              <div className="mt-2 flex items-baseline justify-between gap-4">
                <p className="font-display text-lg font-bold text-slate-900">
                  {activePackage.name}
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-[#0F766E]">
                  {activePackage.priceLabel}
                </p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {activePackage.description}
              </p>

              <div className="mt-5 flex items-start gap-3 border-t border-slate-200 pt-4">
                <CalendarCheck2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-slate-700">
                  Tarifa promocional de diagnóstico sin costo válida para solicitudes registradas
                  hasta el{' '}
                  <strong className="font-semibold text-slate-900">
                    {COMPANY_INFO.campaignDeadlineLabel}
                  </strong>
                  .
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submittedQuote ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-slate-200 bg-[#FAFAFA] p-6 sm:p-8"
              >
                <div className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#0F766E]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      Solicitud registrada correctamente
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Ya tenemos tu información lista. Continúa por WhatsApp para coordinar la
                      atención con nuestro equipo técnico.
                    </p>
                  </div>
                </div>

                <dl className="mt-6 grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-white p-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-slate-500">Paquete elegido</dt>
                    <dd className="mt-0.5 font-semibold text-slate-900">
                      {activePackage.name} ({activePackage.priceLabel})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Área o ambientes</dt>
                    <dd className="mt-0.5 font-medium text-slate-900">
                      {submittedQuote.areaInput}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Cliente y distrito</dt>
                    <dd className="mt-0.5 font-medium text-slate-900">
                      {submittedQuote.fullName} · {resolvedSubmittedDistrict}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Celular / WhatsApp</dt>
                    <dd className="mt-0.5 font-mono font-medium tabular-nums text-slate-900">
                      {submittedQuote.phone}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-slate-500">Modalidad de atención</dt>
                    <dd className="mt-0.5 font-medium text-slate-900">
                      {submittedQuote.modality === 'whatsapp_visita'
                        ? 'Visita técnica y cotización detallada por WhatsApp'
                        : `Cotización referencial por correo electrónico (${submittedQuote.email})`}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <a
                    href={buildQuoteWhatsAppUrl(submittedQuote)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackGA4Event('click_whatsapp', {
                        source: 'quote_confirmation',
                        package_id: submittedQuote.packageId,
                      })
                    }
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#15803D] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Continuar por WhatsApp ahora</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Editar solicitud</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-8 rounded-xl border border-slate-200 bg-[#FAFAFA] p-6 sm:p-8"
              >
                {/* Paso 1 */}
                <fieldset className="space-y-4">
                  <legend className="font-display text-base font-bold text-slate-900">
                    <span className="mr-2 font-mono text-sm font-semibold text-[#0F766E]">
                      01.
                    </span>
                    Paso 1 — Elige paquete y área
                  </legend>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {PAINTING_PACKAGES.map((pkg) => {
                      const active = pkg.id === selectedPackageId;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => onChangePackageId(pkg.id)}
                          className={`flex flex-col items-start rounded-lg border p-3.5 text-left transition-colors duration-150 ${
                            active
                              ? 'border-[#0F766E] bg-white ring-1 ring-[#0F766E]'
                              : 'border-slate-200 bg-white hover:border-slate-300'
                          }`}
                        >
                          <span className="text-xs font-semibold text-slate-900">
                            {pkg.name.replace('Paquete ', '')}
                          </span>
                          <span className="mt-0.5 font-mono text-xs tabular-nums text-[#0F766E]">
                            {pkg.priceLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-area"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Metraje aproximado (m²) o número de ambientes
                    </label>
                    <input
                      id="quote-area"
                      name="areaInput"
                      type="text"
                      value={areaInput}
                      onChange={(e) => {
                        setAreaInput(e.target.value);
                        if (errors.areaInput) {
                          setErrors((prev) => ({ ...prev, areaInput: undefined }));
                        }
                      }}
                      placeholder="Ej. 60 m² o 3 ambientes (sala, comedor y pasadizo)"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                    />
                    <div className="mt-2 flex flex-wrap gap-2">
                      {AREA_QUICK_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => {
                            setAreaInput(preset);
                            if (errors.areaInput) {
                              setErrors((prev) => ({ ...prev, areaInput: undefined }));
                            }
                          }}
                          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                    {errors.areaInput && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">{errors.areaInput}</p>
                    )}
                  </div>
                </fieldset>

                {/* Paso 2 */}
                <fieldset className="space-y-4 border-t border-slate-200 pt-6">
                  <legend className="font-display text-base font-bold text-slate-900">
                    <span className="mr-2 font-mono text-sm font-semibold text-[#0F766E]">
                      02.
                    </span>
                    Paso 2 — Tus datos y ubicación
                  </legend>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="quote-name"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Nombre completo
                      </label>
                      <input
                        id="quote-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) {
                            setErrors((prev) => ({ ...prev, fullName: undefined }));
                          }
                        }}
                        placeholder="Ej. Luis Paredes Quispe"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-district"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Distrito en Lima
                      </label>
                      <select
                        id="quote-district"
                        name="district"
                        value={district}
                        onChange={(e) => {
                          setDistrict(e.target.value);
                          if (errors.district) {
                            setErrors((prev) => ({ ...prev, district: undefined }));
                          }
                        }}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                      >
                        <option value="">Selecciona un distrito</option>
                        {LIMA_DISTRICTS.map((dist) => (
                          <option key={dist} value={dist}>
                            {dist}
                          </option>
                        ))}
                      </select>
                      {errors.district && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.district}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Celular / WhatsApp
                      </label>
                      <input
                        id="quote-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder="Ej. 987 654 321"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm tabular-nums text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">{errors.phone}</p>
                      )}
                    </div>

                    {district === 'Otro distrito de Lima' && (
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="quote-custom-district"
                          className="block text-sm font-medium text-slate-800"
                        >
                          Especifica tu distrito en Lima
                        </label>
                        <input
                          id="quote-custom-district"
                          name="customDistrict"
                          type="text"
                          value={customDistrict}
                          onChange={(e) => {
                            setCustomDistrict(e.target.value);
                            if (errors.customDistrict) {
                              setErrors((prev) => ({ ...prev, customDistrict: undefined }));
                            }
                          }}
                          placeholder="Ej. Ate, Magdalena, Breña..."
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                        />
                        {errors.customDistrict && (
                          <p className="mt-1.5 text-xs font-medium text-red-700">
                            {errors.customDistrict}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </fieldset>

                {/* Paso 3 */}
                <fieldset className="space-y-3 border-t border-slate-200 pt-6">
                  <legend className="font-display text-base font-bold text-slate-900">
                    <span className="mr-2 font-mono text-sm font-semibold text-[#0F766E]">
                      03.
                    </span>
                    Paso 3 — Modalidad de atención
                  </legend>

                  <div className="space-y-2.5">
                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors duration-150 ${
                        modality === 'whatsapp_visita'
                          ? 'border-[#0F766E] bg-white ring-1 ring-[#0F766E]'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="attentionModality"
                        value="whatsapp_visita"
                        checked={modality === 'whatsapp_visita'}
                        onChange={() => {
                          setModality('whatsapp_visita');
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        className="mt-1 h-4 w-4 accent-[#0F766E]"
                      />
                      <span className="text-sm font-medium text-slate-900">
                        Opción recomendada: Visita técnica y cotización detallada por WhatsApp.
                      </span>
                    </label>

                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors duration-150 ${
                        modality === 'correo_referencial'
                          ? 'border-[#0F766E] bg-white ring-1 ring-[#0F766E]'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="attentionModality"
                        value="correo_referencial"
                        checked={modality === 'correo_referencial'}
                        onChange={() => setModality('correo_referencial')}
                        className="mt-1 h-4 w-4 accent-[#0F766E]"
                      />
                      <span className="text-sm font-medium text-slate-800">
                        Recibir cotización referencial por correo electrónico.
                      </span>
                    </label>
                  </div>

                  {modality === 'correo_referencial' && (
                    <div className="pt-1">
                      <label
                        htmlFor="quote-email"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Correo electrónico
                      </label>
                      <input
                        id="quote-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        placeholder="nombre@correo.com"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">{errors.email}</p>
                      )}
                    </div>
                  )}
                </fieldset>

                <div className="border-t border-slate-200 pt-6">
                  <p className="mb-4 text-xs leading-relaxed text-slate-600">
                    Tarifa promocional de diagnóstico sin costo válida para solicitudes registradas
                    hasta el{' '}
                    <span className="font-semibold text-slate-900">
                      {COMPANY_INFO.campaignDeadlineLabel}
                    </span>
                    .
                  </p>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#115E59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Enviar solicitud y continuar por WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
