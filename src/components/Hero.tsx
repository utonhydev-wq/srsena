import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import type { BusinessStatus } from '../utils/hours';
import {
  ArrowUpRightIcon,
  ClockIcon,
  MapPinIcon,
  StreetViewIcon,
  WhatsAppIcon,
} from './Icons';

interface HeroProps {
  status: BusinessStatus;
}

export function Hero({ status }: HeroProps) {
  const heroWhatsAppHref = buildWhatsAppUrl(
    'Olá, Barbearia Sr. Sena! Vim pelo site e gostaria de agendar um horário.'
  );

  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-[calc(5.25rem+env(safe-area-inset-top))] pb-16 sm:pt-[calc(6.5rem+env(safe-area-inset-top))] sm:pb-24"
    >
      {/* Architectural SVG backdrop inspired by Sr. Sena geometric monogram */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden text-[#3F4D30]/[0.07] dark:text-[#C6A76F]/[0.08]"
      >
        <path
          d="M120 0V720M1320 0V720M0 160H1440M0 560H1440"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M920 80H1240V220H1040V360H1240V520H920"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <rect
          x="1032"
          y="212"
          width="16"
          height="16"
          fill="#B0925D"
          fillOpacity="0.22"
        />
        <rect
          x="1032"
          y="352"
          width="16"
          height="16"
          fill="#B0925D"
          fillOpacity="0.22"
        />
        <rect
          x="912"
          y="512"
          width="16"
          height="16"
          fill="#B0925D"
          fillOpacity="0.22"
        />
      </svg>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Primary conversion column */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-4 mb-7">
              <div className="animate-logo-breathe flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-full border border-[#E8E4DC] bg-white p-2 shadow-sm dark:border-[#2A3327]">
                <img
                  src={BUSINESS.logoSrc}
                  alt="Logo Barbearia Sr. Sena"
                  className="h-full w-full rounded-full object-contain"
                  width={64}
                  height={64}
                />
              </div>

              <div
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs sm:text-sm font-semibold ${
                  status.isOpen
                    ? 'border-[#3F4D30]/25 bg-[#3F4D30]/10 text-[#2E3A22] dark:border-[#7B9760]/40 dark:bg-[#5B6E46]/25 dark:text-[#DDE7D2]'
                    : 'border-[#9B3B31]/25 bg-[#9B3B31]/10 text-[#7F2A22] dark:border-[#E07A70]/35 dark:bg-[#9B3B31]/25 dark:text-[#F6CBC6]'
                }`}
              >
                <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                  {status.isOpen && (
                    <span className="animate-status-pulse absolute inset-0 rounded-full bg-[#3F4D30] dark:bg-[#8EB36C]" />
                  )}
                  <span
                    className={`relative h-2.5 w-2.5 rounded-full ${
                      status.isOpen
                        ? 'bg-[#3F4D30] dark:bg-[#8EB36C]'
                        : 'bg-[#A63A30] dark:bg-[#E27B70]'
                    }`}
                  />
                </span>
                <span>{status.detailLabel}</span>
              </div>
            </div>

            <h1 className="font-display text-[2.25rem] sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.025em] leading-[1.08] text-[#1C2018] dark:text-[#F4F2EC] [text-wrap:balance]">
              Corte de precisão e barba alinhada na medida certa.
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#5A6153] dark:text-[#B4B9AE]">
              Barbearia Sr. Sena, comandada por {BUSINESS.owner} em Jardim Jordão,
              Jaboatão dos Guararapes. Atendimento masculino e infantil com cuidado em
              cada detalhe.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href={heroWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-shimmer flex items-center justify-center gap-2.5 w-full sm:w-auto px-5 py-3.5 rounded-xl bg-[#3F4D30] text-sm sm:text-base font-semibold text-white text-center leading-snug box-border overflow-hidden hover:bg-[#313D25] dark:bg-[#5B6E46] dark:text-[#F4F2EC] dark:hover:bg-[#4D5E3B] transition-colors duration-200"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Agendar no WhatsApp</span>
              </a>

              <a
                href={BUSINESS.streetViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-5 py-3.5 rounded-xl border border-[#D8D1C4] bg-white text-sm sm:text-base font-semibold text-[#1C2018] text-center leading-snug box-border overflow-hidden hover:border-[#B0925D] hover:text-[#3F4D30] dark:border-[#2A3327] dark:bg-[#181E16] dark:text-[#F4F2EC] dark:hover:border-[#C6A76F] dark:hover:text-[#C6A76F] transition-colors duration-200"
              >
                <StreetViewIcon className="w-5 h-5 shrink-0 text-[#B0925D] dark:text-[#C6A76F]" />
                <span>Ver Tour no Street View</span>
              </a>
            </div>
          </div>

          {/* Right editorial architectural panel (real identity & practical facts, zero invented numbers) */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#E8E4DC] bg-white p-6 sm:p-8 dark:border-[#2A3327] dark:bg-[#181E16]">
              {/* Subtle architectural top bar inspired by the brass & moss palette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#3F4D30] via-[#B0925D] to-transparent dark:from-[#5B6E46] dark:via-[#C6A76F]"
              />

              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E8E4DC] dark:border-[#2A3327]">
                <div>
                  <p className="font-display text-xl font-bold tracking-tight text-[#1C2018] dark:text-[#F4F2EC]">
                    {BUSINESS.brandFull}
                  </p>
                  <p className="mt-1 text-sm text-[#5A6153] dark:text-[#B4B9AE]">
                    Por {BUSINESS.owner} · {BUSINESS.neighborhood}
                  </p>
                </div>

                {/* Subtle architectural checkerboard square kept safely clear of copy */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block h-10 w-10 shrink-0 rounded-md opacity-25 dark:opacity-30"
                  style={{
                    backgroundImage:
                      'conic-gradient(#3F4D30 90deg, transparent 90deg 180deg, #3F4D30 180deg 270deg, transparent 270deg)',
                    backgroundSize: '10px 10px',
                  }}
                />
              </div>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#B0925D] dark:text-[#C6A76F]" />
                  <div>
                    <dt className="font-semibold text-[#1C2018] dark:text-[#F4F2EC]">
                      Endereço
                    </dt>
                    <dd className="mt-0.5 text-[#5A6153] dark:text-[#B4B9AE] leading-relaxed">
                      {BUSINESS.street} — {BUSINESS.neighborhood}
                      <br />
                      {BUSINESS.cityState}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#B0925D] dark:text-[#C6A76F]" />
                  <div>
                    <dt className="font-semibold text-[#1C2018] dark:text-[#F4F2EC]">
                      Funcionamento
                    </dt>
                    <dd className="mt-0.5 text-[#5A6153] dark:text-[#B4B9AE] tabular-nums leading-relaxed">
                      Seg a sex: 09h às 19h · Sáb: 08h às 19h · Dom: 09h às 12h
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 pt-5 border-t border-[#E8E4DC] dark:border-[#2A3327] flex items-center justify-between gap-4">
                <a
                  href="#na-pratica"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3F4D30] hover:text-[#313D25] dark:text-[#C6A76F] dark:hover:text-[#DFC493] transition-colors duration-200"
                >
                  <span>Assistir cortes na prática</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </a>
                <span className="text-xs font-medium text-[#5A6153] dark:text-[#B4B9AE] tabular-nums">
                  {BUSINESS.whatsappDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
