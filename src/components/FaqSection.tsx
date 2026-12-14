import { useState } from 'react';
import { FAQ_ITEMS } from '../data/business';
import { useReveal } from '../hooks/useReveal';
import { PlusIcon } from './Icons';

export function FaqSection() {
  const { ref, visible } = useReveal<HTMLElement>();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      ref={ref}
      className="py-16 sm:py-24 border-t border-[#E8E4DC] dark:border-[#2A3327]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-item max-w-2xl" data-visible={visible}>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C2018] dark:text-[#F4F2EC] [text-wrap:balance]">
            Dúvidas Frequentes
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5A6153] dark:text-[#B4B9AE]">
            Respostas diretas sobre agendamento, horários, atendimento infantil e
            como chegar.
          </p>
        </div>

        <div
          className="reveal-item mt-10 divide-y divide-[#E8E4DC] rounded-2xl border border-[#E8E4DC] bg-white dark:divide-[#2A3327] dark:border-[#2A3327] dark:bg-[#181E16]"
          data-visible={visible}
        >
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div key={item.id} className="px-5 sm:px-7">
                <button
                  type="button"
                  onClick={() => handleToggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full min-h-[60px] items-center justify-between gap-4 py-5 text-left cursor-pointer"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-[#1C2018] dark:text-[#F4F2EC] leading-snug">
                    {item.question}
                  </span>

                  {/* Circular + icon rotating 45deg to × (zero chevron-down) */}
                  <span
                    aria-hidden="true"
                    className={`w-8 h-8 rounded-full border shrink-0 flex items-center justify-center transition-colors duration-200 ${
                      isOpen
                        ? 'border-[#B0925D] bg-[#B0925D]/10 text-[#B0925D] dark:border-[#C6A76F] dark:bg-[#C6A76F]/15 dark:text-[#C6A76F]'
                        : 'border-[#E8E4DC] text-[#B0925D] dark:border-[#2A3327] dark:text-[#C6A76F]'
                    }`}
                  >
                    <PlusIcon
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="pb-5 pr-12 text-sm sm:text-base leading-relaxed text-[#5A6153] dark:text-[#B4B9AE]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
