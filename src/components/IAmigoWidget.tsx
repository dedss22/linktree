import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { Lang, OFFICIAL_URLS, UI_COPY } from '../data/links.js';
import { ChatMessage, sendToIAmigo } from '../services/iamigo.js';
import { ArrowUpRightIcon, IAmigoBubbleIcon } from './Icons.js';

interface IAmigoWidgetProps {
  lang: Lang;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

export function IAmigoWidget({ lang, isOpen, onToggle, onClose }: IAmigoWidgetProps) {
  const copy = UI_COPY[lang].iamigo;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [connectionMode, setConnectionMode] = useState<'online' | 'local'>('online');
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => inputRef.current?.focus(), 140);
    }
  }, [isOpen, messages.length, isSending]);

  // Lock background scroll on mobile when bottom-sheet chat is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    if (window.innerWidth < 640) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isSending) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsSending(true);

    const res = await sendToIAmigo(nextHistory, lang);
    setConnectionMode(res.mode);
    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: res.reply,
      },
    ]);
    setIsSending(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  const resetChat = () => {
    setMessages([]);
    setInput('');
    setConnectionMode('online');
  };

  return (
    <>
      {/* Mobile dim backdrop behind Bottom Sheet */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-[#0A0709]/75 backdrop-blur-[2px] sm:hidden"
        />
      )}

      {/* Chat Panel: Full-width Bottom Sheet on Mobile, Floating Popover on Desktop */}
      {isOpen && (
        <section
          aria-label="I.Amigo Chat"
          className="fixed inset-x-0 bottom-0 z-50 flex h-[82dvh] max-h-[620px] flex-col overflow-hidden rounded-t-3xl border-t border-[#E76F51]/45 bg-[#1A1518]/98 pb-[env(safe-area-inset-bottom)] shadow-[0_-16px_50px_rgba(8,5,7,0.92)] backdrop-blur-xl sm:inset-x-auto sm:right-6 sm:bottom-22 sm:h-[470px] sm:w-[378px] sm:rounded-2xl sm:border sm:border-[#F4A261]/35 sm:pb-0 sm:shadow-[0_24px_60px_rgba(8,5,7,0.9),0_0_32px_rgba(231,111,81,0.16)]"
        >
          {/* Mobile sheet drag pill */}
          <div className="flex justify-center pt-2 pb-1 sm:hidden">
            <span className="h-1 w-10 rounded-full bg-[#382D32]" />
          </div>

          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#30262B] bg-[#120F12]/85 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="iamigo-orb h-8 w-8 shrink-0 rounded-full" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-editorial text-sm font-semibold text-[#F5EFE6]">{copy.title}</span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#52B788]/30 bg-[#52B788]/12 px-2 py-0.5 text-[10px] font-semibold text-[#7AD3A8]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#52B788]" />
                    {connectionMode === 'online' ? copy.statusOnline : copy.statusLocal}
                  </span>
                </div>
                <p className="text-[11px] text-[#BFB3A8]">{copy.subtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <a
                href={OFFICIAL_URLS.iamigoFullscreen}
                target="_blank"
                rel="noopener noreferrer"
                title={copy.fullscreen}
                aria-label={copy.fullscreen}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#382D32] bg-[#231C20] text-[#BFB3A8] transition active:scale-95 hover:border-[#F4A261]/60 hover:text-[#F4A261] sm:h-7 sm:w-7"
              >
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={resetChat}
                title={copy.newChat}
                aria-label={copy.newChat}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#382D32] bg-[#231C20] text-xs text-[#BFB3A8] transition active:scale-95 hover:border-[#F4A261]/60 hover:text-[#F4A261] sm:h-7 sm:w-7"
              >
                ↻
              </button>
              <button
                type="button"
                onClick={onClose}
                title={copy.close}
                aria-label={copy.close}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#382D32] bg-[#231C20] text-xs text-[#BFB3A8] transition active:scale-95 hover:border-[#E76F51]/70 hover:text-[#E76F51] sm:h-7 sm:w-7"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="chat-scroll flex-1 space-y-3 overflow-y-auto px-4 py-3.5">
            <div className="flex items-start gap-2.5">
              <div className="iamigo-orb mt-1 h-5 w-5 shrink-0 rounded-full" />
              <div className="max-w-[84%] rounded-2xl rounded-tl-sm border border-[#30262B] bg-[#231C20] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#F5EFE6] sm:text-xs">
                {copy.welcome}
              </div>
            </div>

            {messages.map((msg) =>
              msg.role === 'user' ? (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-[84%] rounded-2xl rounded-tr-sm bg-[#F4A261] px-3.5 py-2.5 text-[13px] leading-relaxed font-semibold text-[#120F12] shadow-[0_4px_16px_rgba(244,162,97,0.28)] sm:py-2 sm:text-xs">
                    {msg.content}
                  </div>
                </div>
              ) : (
                <div key={msg.id} className="flex items-start gap-2.5">
                  <div className="iamigo-orb mt-1 h-5 w-5 shrink-0 rounded-full" />
                  <div className="max-w-[84%] rounded-2xl rounded-tl-sm border border-[#30262B] bg-[#231C20] px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-wrap text-[#F5EFE6] sm:text-xs">
                    {msg.content}
                  </div>
                </div>
              )
            )}

            {isSending && (
              <div className="flex items-start gap-2.5">
                <div className="iamigo-orb mt-1 h-5 w-5 shrink-0 animate-pulse rounded-full" />
                <div className="rounded-2xl rounded-tl-sm border border-[#30262B] bg-[#231C20] px-3.5 py-2.5 text-xs text-[#F4A261]">
                  <span className="inline-flex gap-1">
                    <span className="animate-bounce">•</span>
                    <span className="animate-bounce [animation-delay:120ms]">•</span>
                    <span className="animate-bounce [animation-delay:240ms]">•</span>
                  </span>
                </div>
              </div>
            )}

            {/* Quick Suggestion Chips */}
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {copy.chips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => void sendMessage(chip)}
                    className="min-h-[36px] cursor-pointer rounded-full border border-[#382D32] bg-[#231C20]/90 px-3.5 py-1.5 text-left text-xs text-[#F5EFE6] transition active:scale-95 hover:border-[#F4A261]/70 hover:bg-[#F4A261]/10 hover:text-[#F4A261] sm:min-h-0 sm:px-3 sm:text-[11px]"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input Bar (16px font on mobile prevents iOS Safari auto-zoom, no internal scrollbar) */}
          <form onSubmit={handleSubmit} className="border-t border-[#30262B] bg-[#120F12]/90 p-3">
            <div className="flex items-end gap-2 rounded-2xl border border-[#E76F51]/35 bg-[#1A1518] px-3.5 py-2 focus-within:border-[#F4A261] focus-within:shadow-[0_0_16px_rgba(244,162,97,0.18)]">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={copy.placeholder}
                className="max-h-24 min-h-[24px] flex-1 resize-none overflow-hidden bg-transparent text-[16px] leading-6 text-[#F5EFE6] placeholder:text-[#8D8178] focus:outline-none sm:text-xs sm:leading-5"
              />
              <button
                type="submit"
                disabled={isSending || !input.trim()}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#E76F51] text-sm font-bold text-[#120F12] transition active:scale-95 hover:bg-[#F4A261] disabled:cursor-not-allowed disabled:opacity-40 sm:h-7 sm:w-7 sm:text-xs"
                aria-label="Send"
              >
                →
              </button>
            </div>
            <p className="mt-1.5 text-center text-[10px] text-[#8D8178]">{copy.hint}</p>
          </form>
        </section>
      )}

      {/* Floating Bubble Trigger (compact 52x52px corner pocket, hidden on mobile while bottom-sheet is open) */}
      <button
        id="floating-iamigo-btn"
        type="button"
        onClick={onToggle}
        aria-label={isOpen ? copy.close : copy.openBubble}
        title={isOpen ? copy.close : copy.openBubble}
        className={`fixed right-3.5 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 flex h-13 w-13 cursor-pointer items-center justify-center rounded-full border border-[#F4A261]/50 bg-[#1A1518]/95 shadow-[0_10px_30px_rgba(8,5,7,0.88),0_0_22px_rgba(231,111,81,0.32)] backdrop-blur-md transition duration-200 active:scale-95 hover:scale-105 hover:border-[#F4A261] hover:shadow-[0_12px_34px_rgba(244,162,97,0.42)] sm:right-6 sm:bottom-6 sm:h-13 sm:w-13 ${
          isOpen ? 'hidden sm:flex' : 'flex'
        }`}
      >
        {isOpen ? (
          <span className="text-base font-semibold text-[#F5EFE6]">✕</span>
        ) : (
          <IAmigoBubbleIcon className="h-7 w-7 transition-transform duration-200" />
        )}
        <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3 sm:h-3.5 sm:w-3.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#52B788] opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[#1A1518] bg-[#52B788] sm:h-3.5 sm:w-3.5" />
        </span>
      </button>
    </>
  );
}
