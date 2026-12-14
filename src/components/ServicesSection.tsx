import type { CSSProperties } from 'react';
import { SERVICES, buildWhatsAppUrl } from '../data/business';
import { useReveal } from '../hooks/useReveal';
import { ServiceIcon, WhatsAppIcon } from './Icons';

export function ServicesSection() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="servicos"
      ref={ref}
      className="py-16 sm:py-24 border-t border-[#E8E4DC] dark:border-[#2A3327]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className="reveal-item flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
          data-visible={visible}
        >
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C2018] dark:text-[#F4F2EC] [text-wrap:balance]">
              Serviços da Barbearia
            </h2>
            <p className="mt-3 text-base text-[#5A6153] dark:text-[#B4B9AE] leading-relaxed">
              Escolha o atendimento ideal e consulte valores e disponibilidade
              diretamente pelo WhatsApp.
            </p>
          </div>
        </div>

        {/* Exclusive Border Beam applied ONLY to these 4 main service cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
          {SERVICES.map((service, idx) => (
            <article
              key={service.id}
              data-visible={visible}
              style={{ '--reveal-delay': `${idx * 35}ms` } as CSSProperties}
              className="reveal-item relative flex flex-col justify-between rounded-2xl border border-[#E8E4DC] bg-white p-6 sm:p-7 dark:border-[#2A3327] dark:bg-[#181E16]"
            >
              {/* Exclusive CSS Border Beam (1.5px #B0925D, 8s linear infinite, staggered) */}
              <span
                aria-hidden="true"
                className="service-border-beam"
                style={{ '--beam-delay': service.beamDelay } as CSSProperties}
              />

              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E8E4DC] bg-[#FAF8F4] text-[#3F4D30] dark:border-[#2A3327] dark:bg-[#111510] dark:text-[#C6A76F]">
                    <ServiceIcon id={service.id} className="w-5 h-5" />
                  </span>
                  <span className="font-display text-sm font-semibold text-[#B0925D] dark:text-[#C6A76F] tabular-nums">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1C2018] dark:text-[#F4F2EC]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#5A6153] dark:text-[#B4B9AE]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E8E4DC] dark:border-[#2A3327]">
                <a
                  href={buildWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl bg-[#3F4D30] text-sm font-semibold text-white text-center leading-snug box-border overflow-hidden hover:bg-[#313D25] dark:bg-[#5B6E46] dark:text-[#F4F2EC] dark:hover:bg-[#4D5E3B] transition-colors duration-200"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Agendar este serviço</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
