import { BUSINESS } from '../data/business';
import { useReveal } from '../hooks/useReveal';
import { MapPinIcon, StreetViewIcon } from './Icons';

export function LocationSection() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="localizacao"
      ref={ref}
      className="py-16 sm:py-24 border-t border-[#E8E4DC] dark:border-[#2A3327]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className="reveal-item grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch"
          data-visible={visible}
        >
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C2018] dark:text-[#F4F2EC] [text-wrap:balance]">
                Localização & Tour Virtual
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#5A6153] dark:text-[#B4B9AE]">
                Venha nos visitar em Jardim Jordão. Conheça a frente da barbearia
                no Street View ou abra a rota direta no Google Maps.
              </p>

              <div className="mt-6 rounded-2xl border border-[#E8E4DC] bg-white p-5 sm:p-6 dark:border-[#2A3327] dark:bg-[#181E16]">
                <div className="flex items-start gap-3">
                  <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#B0925D] dark:text-[#C6A76F]" />
                  <div>
                    <p className="font-display text-base font-bold text-[#1C2018] dark:text-[#F4F2EC]">
                      {BUSINESS.street}
                    </p>
                    <p className="mt-1 text-sm text-[#5A6153] dark:text-[#B4B9AE]">
                      {BUSINESS.neighborhood}, {BUSINESS.cityState}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={BUSINESS.streetViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl bg-[#3F4D30] text-sm sm:text-base font-semibold text-white text-center leading-snug box-border overflow-hidden hover:bg-[#313D25] dark:bg-[#5B6E46] dark:text-[#F4F2EC] dark:hover:bg-[#4D5E3B] transition-colors duration-200"
              >
                <StreetViewIcon className="w-5 h-5 shrink-0" />
                <span>Tour no Google Street View</span>
              </a>

              <a
                href={BUSINESS.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl border border-[#D8D1C4] bg-white text-sm sm:text-base font-semibold text-[#1C2018] text-center leading-snug box-border overflow-hidden hover:border-[#B0925D] hover:text-[#3F4D30] dark:border-[#2A3327] dark:bg-[#181E16] dark:text-[#F4F2EC] dark:hover:border-[#C6A76F] dark:hover:text-[#C6A76F] transition-colors duration-200"
              >
                <MapPinIcon className="w-5 h-5 shrink-0 text-[#B0925D] dark:text-[#C6A76F]" />
                <span>Como chegar no Google Maps</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-[320px] sm:h-[380px] lg:h-full min-h-[320px] overflow-hidden rounded-2xl border border-[#E8E4DC] bg-white dark:border-[#2A3327] dark:bg-[#181E16]">
              <iframe
                title="Mapa da Barbearia Sr. Sena — Rua São Bento, 106, Jardim Jordão"
                src={BUSINESS.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
