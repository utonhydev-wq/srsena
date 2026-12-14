import { useEffect, useRef, useState, type FormEvent } from 'react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { getAssistantReply, type AssistantAction } from '../utils/assistant';
import type { BusinessStatus } from '../utils/hours';
import {
  ChatSupportIcon,
  CloseIcon,
  SendIcon,
  WhatsAppIcon,
} from './Icons';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  actions?: AssistantAction[];
}

interface FloatingAssistantProps {
  status: BusinessStatus;
}

const QUICK_CHIPS = [
  { label: 'Horários', query: 'Qual o horário de funcionamento?' },
  { label: 'Serviços', query: 'Quais são os serviços?' },
  { label: 'Localização', query: 'Qual a localização e Street View?' },
  { label: 'Agendar', query: 'Quero agendar um horário' },
] as const;

export function FloatingAssistant({ status }: FloatingAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Olá! Sou o assistente da ${BUSINESS.brandFull}. ${status.detailLabel}. Como posso te ajudar?`,
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen && scrollEndRef.current) {
      scrollEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const reply = getAssistantReply(trimmed, new Date());
    const timestamp = Date.now();

    setMessages((prev) => [
      ...prev,
      { id: `u-${timestamp}`, sender: 'user', text: trimmed },
      {
        id: `a-${timestamp + 1}`,
        sender: 'assistant',
        text: reply.text,
        actions: reply.actions,
      },
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    sendMessage(inputValue);
    setInputValue('');
  };

  const floatingWhatsAppHref = buildWhatsAppUrl(
    'Olá, Barbearia Sr. Sena! Gostaria de agendar um horário.'
  );

  return (
    <>
      {/* Compact rounded chat window anchored right above floating WhatsApp */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="Assistente da Barbearia Sr. Sena"
          className="animate-chat-enter fixed right-3 sm:right-5 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-[60] w-[min(86vw,325px)] sm:w-[330px] max-h-[min(390px,calc(100dvh-10.5rem))] rounded-[24px] flex flex-col overflow-hidden shadow-2xl origin-bottom-right border border-[#E8E4DC] bg-[#FAF8F4] dark:border-[#2A3327] dark:bg-[#181E16]"
        >
          {/* Compact high-contrast header */}
          <div className="shrink-0 flex items-center justify-between gap-2 bg-[#3F4D30] px-3.5 py-2.5 text-white dark:bg-[#232D1D] dark:text-[#F4F2EC]">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white p-1">
                <img
                  src={BUSINESS.logoSrc}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full rounded-full object-contain"
                  width={24}
                  height={24}
                />
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold leading-tight text-white">
                  Atendimento Sr. Sena
                </p>
                <p className="text-[11px] leading-tight text-white/85">
                  {status.shortLabel} agora
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar assistente"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/90 hover:bg-white/15 hover:text-white transition-colors duration-200 cursor-pointer"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable messages + quick chips INSIDE the scrollable area below last message */}
          <div className="chat-scroll flex-1 min-h-0 overflow-y-auto px-3.5 py-3 space-y-2.5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3 py-2 text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'rounded-br-sm bg-[#3F4D30] text-white dark:bg-[#5B6E46] dark:text-[#F4F2EC]'
                      : 'rounded-bl-sm border border-[#E8E4DC] bg-white text-[#1C2018] dark:border-[#2A3327] dark:bg-[#111510] dark:text-[#F4F2EC]'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-1.5 flex flex-col gap-1.5 w-[88%]">
                    {msg.actions.map((action) => (
                      <a
                        key={action.label}
                        href={action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-center leading-snug transition-colors duration-200 ${
                          action.variant === 'whatsapp'
                            ? 'bg-[#3F4D30] text-white hover:bg-[#313D25] dark:bg-[#5B6E46] dark:text-[#F4F2EC] dark:hover:bg-[#4D5E3B]'
                            : 'border border-[#D8D1C4] bg-white text-[#1C2018] hover:border-[#B0925D] dark:border-[#2A3327] dark:bg-[#111510] dark:text-[#F4F2EC] dark:hover:border-[#C6A76F]'
                        }`}
                      >
                        {action.variant === 'whatsapp' && (
                          <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span>{action.label}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Quick chips inside scrollable area, right below the last message */}
            <div className="grid grid-cols-2 gap-1.5 w-full pt-1">
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => sendMessage(chip.query)}
                  className="w-full min-h-[32px] px-2.5 py-1.5 text-[11px] font-medium leading-none whitespace-nowrap overflow-hidden box-border rounded-xl border border-[#D8D1C4] bg-white text-[#1C2018] hover:border-[#B0925D] hover:text-[#3F4D30] dark:border-[#2A3327] dark:bg-[#111510] dark:text-[#F4F2EC] dark:hover:border-[#C6A76F] dark:hover:text-[#C6A76F] transition-colors duration-200 cursor-pointer"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <div ref={scrollEndRef} />
          </div>

          {/* Fixed compact input bar (16px on mobile to prevent iOS Safari auto-zoom) */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 flex items-center gap-2 border-t border-[#E8E4DC] bg-white px-3 py-2 dark:border-[#2A3327] dark:bg-[#111510]"
          >
            <label htmlFor="assistant-chat-input" className="sr-only">
              Digite sua pergunta
            </label>
            <input
              ref={inputRef}
              id="assistant-chat-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Pergunte sobre horários, serviços..."
              className="flex-1 min-w-0 bg-transparent py-1.5 text-[16px] sm:text-[13px] text-[#1C2018] placeholder:text-[#5A6153]/75 focus:outline-none dark:text-[#F4F2EC] dark:placeholder:text-[#B4B9AE]/70"
            />
            <button
              type="submit"
              aria-label="Enviar mensagem"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#3F4D30] text-white hover:bg-[#313D25] dark:bg-[#5B6E46] dark:text-[#F4F2EC] dark:hover:bg-[#4D5E3B] transition-colors duration-200 cursor-pointer"
            >
              <SendIcon className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      {/* Bottom-right floating stack */}
      <div className="fixed right-3 sm:right-5 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 flex flex-col items-end gap-3">
        {/* Top button: Assistant trigger — completely disappears when chat is open */}
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Abrir assistente virtual da Barbearia Sr. Sena"
            title="Tirar dúvidas"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B0925D]/45 bg-white text-[#3F4D30] shadow-lg hover:scale-105 hover:border-[#B0925D] dark:border-[#C6A76F]/45 dark:bg-[#181E16] dark:text-[#C6A76F] transition-transform duration-200 cursor-pointer"
          >
            <ChatSupportIcon className="w-5 h-5" />
          </button>
        )}

        {/* Bottom button: Floating WhatsApp with official SVG and 4s subtle pulse */}
        <a
          href={floatingWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Agendar pelo WhatsApp da Barbearia Sr. Sena"
          title="Agendar no WhatsApp"
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#3F4D30] text-white shadow-lg hover:bg-[#313D25] hover:scale-105 dark:bg-[#5B6E46] dark:hover:bg-[#4D5E3B] transition-transform duration-200"
        >
          <span
            aria-hidden="true"
            className="animate-wa-pulse pointer-events-none absolute inset-0 rounded-full border-2 border-[#B0925D] dark:border-[#C6A76F]"
          />
          <WhatsAppIcon className="relative w-6 h-6" />
        </a>
      </div>
    </>
  );
}
