import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { useReveal } from '../hooks/useReveal';
import { SCHEDULE_ROWS, type BusinessStatus } from '../utils/hours';
import { ClockIcon, WhatsAppIcon } from './Icons';

interface HoursSectionProps {
  status: BusinessStatus;
}

export function HoursSection({ status }: HoursSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  const scheduleWhatsAppHref = buildWhatsAppUrl(
    'Olá, Barbearia Sr. Sena! Gostaria de verificar horários disponíveis para atendimento.'
  );

  return (
    <section
      id="horarios"
      ref={ref}
      className="py-16 sm:py-24 border-t border-[#E8E4DC] dark:border-[#2A3327]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className="reveal-item grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
          data-visible={visible}
        >
          {/* Status summary column */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C2018] dark:text-[#F4F2EC] [text-wrap:balance]">
              Horários de Funcionamento
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5A6153] dark:text-[#B4B9AE]">
              Consulte o status em tempo real pelo fuso de Brasília e garanta seu
              horário pelo WhatsApp.
            </p>

            <div className="mt-6 rounded-2xl border border-[#E8E4DC] bg-white p-5 sm:p-6 dark:border-[#2A3327] dark:bg-[#181E16]">
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${
                    status.isOpen
                      ? 'border-[#3F4D30]/25 bg-[#3F4D30]/10 text-[#2E3A22] dark:border-[#7B9760]/40 dark:bg-[#5B6E46]/25 dark:text-[#DDE7D2]'
                      : 'border-[#9B3B31]/25 bg-[#9B3B31]/10 text-[#7F2A22] dark:border-[#E07A70]/35 dark:bg-[#9B3B31]/25 dark:text-[#F6CBC6]'
                  }`}
                >
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    {status.isOpen && (
                      <span className="animate-status-pulse absolute inset-0 rounded-full bg-[#3F4D30] dark:bg-[#8EB36C]" />
                    )}
                    <span
                      className={`relative h-2 w-2 rounded-full ${
                        status.isOpen
                          ? 'bg-[#3F4D30] dark:bg-[#8EB36C]'
                          : 'bg-[#A63A30] dark:bg-[#E27B70]'
                      }`}
                    />
                  </span>
                  <span>{status.isOpen ? 'Aberto agora' : 'Fechado agora'}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A6153] dark:text-[#B4B9AE] tabular-nums">
                  <ClockIcon className="w-4 h-4 text-[#B0925D] dark:text-[#C6A76F]" />
                  <span>{status.currentTimeLabel} (PE)</span>
                </span>
              </div>

              <p className="mt-4 font-display text-lg font-bold text-[#1C2018] dark:text-[#F4F2EC]">
                {status.detailLabel}
              </p>

              <div className="mt-5">
                <a
                  href={scheduleWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl bg-[#3F4D30] text-sm font-semibold text-white text-center leading-snug box-border overflow-hidden hover:bg-[#313D25] dark:bg-[#5B6E46] dark:text-[#F4F2EC] dark:hover:bg-[#4D5E3B] transition-colors duration-200"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Agendar pelo WhatsApp ({BUSINESS.whatsappDisplay})</span>
                </a>
              </div>
            </div>
          </div>

          {/* Schedule table column */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#E8E4DC] bg-white dark:border-[#2A3327] dark:bg-[#181E16]">
              <div className="border-b border-[#E8E4DC] px-6 py-4 dark:border-[#2A3327] flex items-center justify-between">
                <span className="text-sm font-semibold text-[#1C2018] dark:text-[#F4F2EC]">
                  Agenda semanal
                </span>
                <span className="text-xs font-medium text-[#5A6153] dark:text-[#B4B9AE] capitalize">
                  Hoje: {status.dayName}
                </span>
              </div>

              <ul className="divide-y divide-[#E8E4DC] dark:divide-[#2A3327]">
                {SCHEDULE_ROWS.map((row) => {
                  const isToday = row.id === status.activeGroup;

                  return (
                    <li
                      key={row.id}
                      className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 px-6 py-5 transition-colors duration-200 ${
                        isToday
                          ? 'bg-[#3F4D30]/[0.06] dark:bg-[#5B6E46]/15'
                          : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-display text-base sm:text-lg font-semibold ${
                            isToday
                              ? 'text-[#1C2018] dark:text-[#F4F2EC]'
                              : 'text-[#1C2018]/90 dark:text-[#F4F2EC]/90'
                          }`}
                        >
                          {row.label}
                        </span>
                        {isToday && (
                          <span className="text-xs font-semibold text-[#B0925D] dark:text-[#C6A76F]">
                            · Hoje
                          </span>
                        )}
                      </div>

                      <span className="font-display text-base sm:text-lg font-semibold text-[#3F4D30] dark:text-[#C6A76F] tabular-nums">
                        {row.hoursLabel}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
