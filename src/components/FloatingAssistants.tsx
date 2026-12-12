import { type FormEvent, useEffect, useRef, useState } from 'react';
import { Send, X } from 'lucide-react';
import { RABITTO, buildWhatsAppUrl } from '../data/rabittoData';
import { generateAgentReply } from '../utils/rabittoAgent';
import type { StoreStatus } from '../utils/storeHours';
import { LogoEmblem, RabittoChatIcon, WhatsAppIcon } from './BrandIcons';

interface ChatMessage {
  id: string;
  sender: 'agent' | 'user';
  text: string;
  ctaLabel?: string;
  ctaUrl?: string;
}

const QUICK_CHIPS = [
  'Banho & Tosa',
  'Veterinário',
  'Delivery',
  'Horários',
] as const;

interface FloatingAssistantsProps {
  storeStatus: StoreStatus;
}

export function FloatingAssistants({ storeStatus }: FloatingAssistantsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'agent',
      text: 'Olá! Sou o atendimento rápido da Rabitto Pet Store. Como posso ajudar seu Rabittinho hoje?',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Smooth auto-scroll on new messages or open
  useEffect(() => {
    if (!isOpen) return;
    const container = scrollRef.current;
    if (!container) return;
    container.scrollTo({
      top: container.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, isOpen]);

  // Close with Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const pushUserMessage = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const reply = generateAgentReply(trimmed);
    const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, sender: 'user', text: trimmed },
      {
        id: `a-${stamp}`,
        sender: 'agent',
        text: reply.text,
        ctaLabel: reply.ctaLabel,
        ctaUrl: reply.ctaUrl,
      },
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    pushUserMessage(input);
    setInput('');
  };

  const handleChipClick = (chip: string) => {
    pushUserMessage(chip);
  };

  const generalWhatsAppUrl = buildWhatsAppUrl(
    'Olá, Rabitto Pet Store! Vim pelo site e gostaria de atendimento para o meu pet.'
  );

  return (
    <>
      {/* Compact rounded chat window anchored right above the WhatsApp floating button */}
      {isOpen && (
        <section
          aria-label="Atendimento rápido Rabitto Pet Store"
          className="fixed right-3 sm:right-5 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-[60] w-[min(86vw,325px)] sm:w-[330px] rounded-[24px] max-h-[min(390px,calc(100dvh-10.5rem))] flex flex-col overflow-hidden bg-[#FFFFFF] dark:bg-[#1B1714] border border-[#EAE2D8] dark:border-white/[0.1] shadow-[0_18px_48px_rgba(31,26,23,0.16)] dark:shadow-[0_18px_48px_rgba(0,0,0,0.48)] animate-rabitto-chat-open"
        >
          {/* Fixed Header */}
          <div className="shrink-0 px-3.5 py-2.5 flex items-center justify-between gap-2 border-b border-[#EAE2D8] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#161310]">
            <div className="flex items-center gap-2.5 min-w-0">
              <LogoEmblem size="xs" />
              <div className="min-w-0">
                <p className="font-display font-semibold text-[13.5px] leading-tight text-[#1F1A17] dark:text-[#F5F1EC] truncate">
                  Atendimento Rabitto
                </p>
                <p className="text-[11px] leading-tight text-[#5E544D] dark:text-[#BDB3AA] truncate">
                  {storeStatus.isOpen ? 'Aberto · Fecha às 19h' : storeStatus.detail}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar janela de atendimento"
              className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-[#5E544D] dark:text-[#BDB3AA] hover:text-[#1F1A17] dark:hover:text-[#F5F1EC] hover:bg-[#EAE2D8]/60 dark:hover:bg-white/[0.08] transition-colors active:scale-[0.96]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Message List + 4 Quick Chips INSIDE scroll area below last message */}
          <div
            ref={scrollRef}
            className="flex-1 min-h-0 overflow-y-auto rabitto-scrollbar px-3.5 py-3 space-y-2.5"
          >
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3 py-2 text-[12.5px] leading-relaxed ${
                      isUser
                        ? 'bg-[#EA580C] text-white rounded-br-sm'
                        : 'bg-[#FAF8F5] dark:bg-[#241F1B] text-[#1F1A17] dark:text-[#F5F1EC] border border-[#EAE2D8] dark:border-white/[0.08] rounded-bl-sm'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.ctaUrl && msg.ctaLabel && (
                      <a
                        href={msg.ctaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11.5px] font-semibold bg-[#EA580C] hover:bg-[#D44D08] text-white transition-transform active:scale-[0.98]"
                      >
                        {msg.ctaUrl.includes('wa.me') && (
                          <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span>{msg.ctaLabel}</span>
                      </a>
                    )}
                  </div>
                </div>
              );
            })}

            {/* 4 Quick Chips INSIDE the scrollable area, right below the last message */}
            <div
              className="grid grid-cols-2 gap-1.5 w-full pt-1"
              aria-label="Atalhos de atendimento"
            >
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleChipClick(chip)}
                  className="w-full min-h-[32px] px-2.5 py-1.5 text-[11px] font-medium leading-none whitespace-nowrap overflow-hidden box-border rounded-full border border-[#EAE2D8] dark:border-white/[0.1] bg-[#FAF8F5] dark:bg-[#231E1A] text-[#1F1A17] dark:text-[#F5F1EC] hover:border-[#EA580C] dark:hover:border-[#F97316] hover:text-[#EA580C] dark:hover:text-[#F97316] transition-colors active:scale-[0.98] text-center"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Fixed Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 px-3 py-2 border-t border-[#EAE2D8] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#161310] flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pergunte sobre serviços ou rotas..."
              aria-label="Digite sua dúvida para a Rabitto Pet Store"
              className="flex-1 min-w-0 bg-[#FFFFFF] dark:bg-[#1B1714] border border-[#EAE2D8] dark:border-white/[0.1] rounded-full px-3.5 py-1.5 text-[16px] sm:text-[13px] text-[#1F1A17] dark:text-[#F5F1EC] placeholder:text-[#5E544D]/75 dark:placeholder:text-[#BDB3AA]/65 focus:border-[#EA580C] dark:focus:border-[#F97316] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Enviar mensagem"
              className="w-9 h-9 rounded-full shrink-0 flex items-center justify-center bg-[#EA580C] hover:bg-[#D44D08] disabled:opacity-45 text-white transition-transform active:scale-[0.96]"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      {/* Floating vertical stack in bottom-right corner respecting safe-area-inset-bottom */}
      <div className="fixed right-3 sm:right-5 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 flex flex-col items-end gap-3">
        {/* Circular Agent button disappears when chat is open (never duplicate X below window) */}
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Abrir atendimento rápido da Rabitto Pet Store"
            title="Atendimento rápido"
            className="w-12 h-12 sm:w-13 sm:h-13 rounded-full flex items-center justify-center bg-[#FFFFFF] dark:bg-[#1B1714] text-[#EA580C] dark:text-[#F97316] border border-[#EAE2D8] dark:border-white/[0.12] shadow-[0_8px_24px_rgba(31,26,23,0.14)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 active:scale-[0.97] transition-transform"
          >
            <RabittoChatIcon className="w-6 h-6" />
          </button>
        )}

        {/* Official Floating WhatsApp Button with gentle 4s pulse */}
        <a
          href={generalWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Conversar no WhatsApp oficial ${RABITTO.whatsappDisplay}`}
          title={`WhatsApp ${RABITTO.whatsappDisplay}`}
          className="relative w-14 h-14 rounded-full flex items-center justify-center bg-[#25D366] hover:bg-[#1FB858] text-white shadow-[0_10px_28px_rgba(37,211,102,0.34)] hover:-translate-y-0.5 active:scale-[0.97] transition-transform"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] animate-rabitto-wa-pulse -z-10"
          />
          <WhatsAppIcon className="w-7 h-7" />
        </a>
      </div>
    </>
  );
}
