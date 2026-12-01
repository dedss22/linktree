import { useState, type ReactNode } from 'react';
import avatarImg from './assets/avatar.jpg';
import {
  ArrowUpRightIcon,
  FacebookIcon,
  GitHubIcon,
  GlobeIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  TwitterXIcon,
  WhatsAppIcon,
} from './components/Icons.js';
import { IAmigoWidget } from './components/IAmigoWidget.js';
import { Lang, LinkItem, OFFICIAL_URLS, PRIMARY_LINKS, UI_COPY } from './data/links.js';

function getLinkIcon(id: LinkItem['id'], compact = false): ReactNode {
  const iconSize = compact ? 'h-4 w-4 sm:h-4.5 sm:w-4.5' : 'h-5 w-5';
  switch (id) {
    case 'site':
      return <GlobeIcon className={`${iconSize} text-[#F4A261]`} />;
    case 'whatsapp':
      return <WhatsAppIcon className={`${iconSize} text-[#52B788]`} />;
    case 'iamigo':
      return <div className={`iamigo-orb ${iconSize} rounded-full`} />;
    case 'instagram':
      return <InstagramIcon className={`${iconSize} text-[#E76F51]`} />;
    case 'linkedin':
      return <LinkedInIcon className={`${iconSize} text-[#F4A261]`} />;
    case 'twitter':
      return <TwitterXIcon className={compact ? 'h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#F5EFE6]' : 'h-4.5 w-4.5 text-[#F5EFE6]'} />;
    case 'facebook':
      return <FacebookIcon className={`${iconSize} text-[#2A9D8F]`} />;
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>('pt');
  const [copied, setCopied] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 18 });

  const copy = UI_COPY[lang];
  const siteLink = PRIMARY_LINKS.find((item) => item.id === 'site')!;
  const conversionLinks = PRIMARY_LINKS.filter(
    (item) => item.id === 'whatsapp' || item.id === 'iamigo'
  );
  const socialLinks = PRIMARY_LINKS.filter(
    (item) =>
      item.id === 'instagram' ||
      item.id === 'linkedin' ||
      item.id === 'twitter' ||
      item.id === 'facebook'
  );

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const x = (e.clientX / Math.max(1, window.innerWidth)) * 100;
        const y = (e.clientY / Math.max(1, window.innerHeight)) * 100;
        setSpotlight({ x, y });
      }}
      className="relative min-h-[100dvh] overflow-x-hidden bg-[#120F12] text-[#F5EFE6]"
    >
      {/* Nocturnal SOPRO Ambient Warm Gradient + Organic Auras + Film Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_95%_55%_at_50%_-10%,#26181B_0%,#171215_52%,#120F12_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-24 -left-24 h-80 w-80 rounded-full bg-[#E76F51]/14 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#2A9D8F]/12 blur-3xl"
      />
      <div aria-hidden="true" className="bg-film-grain pointer-events-none fixed inset-0 opacity-[0.035]" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 hidden transition-opacity duration-300 sm:block"
        style={{
          background: `radial-gradient(540px circle at ${spotlight.x}% ${spotlight.y}%, rgba(244, 162, 97, 0.085), transparent 60%)`,
        }}
      />

      {/* Mobile-First Static Cockpit Shell (100dvh, zero vertical scroll) */}
      <div className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-lg flex-col justify-between px-3 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:max-w-2xl sm:justify-center sm:gap-4 sm:px-6 sm:py-5">
        {/* Top Utility Header */}
        <header className="flex items-center justify-between gap-2">
          <a
            href={OFFICIAL_URLS.site}
            target="_blank"
            rel="noopener noreferrer"
            className="font-editorial inline-flex min-h-[30px] items-center text-[13px] font-semibold tracking-tight text-[#F5EFE6]/90 transition active:scale-95 hover:text-[#F4A261] sm:text-sm"
          >
            {copy.brand}
          </a>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => void handleCopyUrl()}
              className="min-h-[28px] cursor-pointer rounded-full border border-[#30262B] bg-[#1A1518]/90 px-2.5 py-0.5 text-[10.5px] font-medium text-[#BFB3A8] backdrop-blur-md transition active:scale-95 hover:border-[#F4A261]/55 hover:text-[#F5EFE6] sm:min-h-[32px] sm:px-3 sm:text-[11px]"
            >
              {copied ? copy.copied : copy.copyLink}
            </button>

            <div className="flex items-center rounded-full border border-[#30262B] bg-[#1A1518]/90 p-0.5 text-[10.5px] font-semibold backdrop-blur-md sm:text-[11px]">
              <button
                type="button"
                onClick={() => setLang('pt')}
                className={`min-h-[24px] cursor-pointer rounded-full px-2 py-0.5 transition sm:min-h-[26px] sm:px-2.5 ${
                  lang === 'pt' ? 'bg-[#F5EFE6] text-[#120F12]' : 'text-[#8D8178] hover:text-[#F5EFE6]'
                }`}
              >
                PT
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`min-h-[24px] cursor-pointer rounded-full px-2 py-0.5 transition sm:min-h-[26px] sm:px-2.5 ${
                  lang === 'en' ? 'bg-[#F5EFE6] text-[#120F12]' : 'text-[#8D8178] hover:text-[#F5EFE6]'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </header>

        {/* Compact Horizontal Hero Profile */}
        <section className="mt-2 flex flex-col sm:mt-0">
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <div className="rounded-full bg-gradient-to-tr from-[#E76F51] via-[#F4A261] to-[#52B788] p-[2px] shadow-[0_0_24px_rgba(231,111,81,0.28)] sm:p-[2.5px]">
                <div className="h-14 w-14 overflow-hidden rounded-full bg-[#1A1518] sm:h-16 sm:w-16">
                  <img
                    src={avatarImg}
                    alt="André Carvalho"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
              <span
                title={copy.tagline}
                className="absolute right-0.5 bottom-0.5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-[#120F12] bg-[#52B788] shadow-[0_0_10px_rgba(82,183,136,0.7)] sm:h-3.5 sm:w-3.5"
              />
            </div>

            <div className="min-w-0 flex-1 text-left">
              <h1 className="font-editorial truncate text-[20px] leading-tight font-semibold tracking-tight text-[#F5EFE6] sm:text-[26px]">
                André Carvalho
              </h1>
              <p className="mt-0.5 truncate text-[10.5px] font-medium tracking-wide text-[#F4A261] sm:text-xs">
                {copy.role}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#382D32] bg-[#1A1518]/90 px-2.5 py-0.5 text-[10px] font-medium text-[#BFB3A8] sm:text-[10.5px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#52B788]" />
                  {copy.tagline}
                </span>
              </div>
            </div>
          </div>

          <p className="mt-1.5 text-left text-[11px] leading-[1.35] text-[#BFB3A8] sm:mt-2 sm:text-[13px] sm:leading-relaxed">
            {copy.bio}
          </p>
        </section>

        {/* Personal Bento Grid */}
        <main className="mt-2 flex flex-col gap-2 sm:mt-0 sm:gap-2.5">
          {/* Bloco 1: Featured Personal Site */}
          <a
            href={typeof siteLink.href === 'string' ? siteLink.href : siteLink.href?.[lang]}
            target="_blank"
            rel="noopener noreferrer"
            className="link-card group flex min-h-[58px] w-full items-center justify-between gap-2.5 rounded-[20px] border border-[#E76F51]/45 bg-gradient-to-r from-[#2B1B1A]/95 via-[#211618]/95 to-[#1A1518]/95 px-3 py-2 text-left shadow-[0_8px_24px_rgba(231,111,81,0.14)] backdrop-blur-md hover:border-[#F4A261]/75 sm:px-4 sm:py-3"
          >
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#382D32] bg-[#120F12]/90 sm:h-10 sm:w-10">
                {getLinkIcon(siteLink.id)}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[13px] font-semibold text-[#F5EFE6] sm:text-sm">
                    {siteLink.title[lang]}
                  </span>
                  {siteLink.badge && (
                    <span className="rounded-full border border-[#E76F51]/35 bg-[#E76F51]/15 px-2 py-0.5 text-[9.5px] font-semibold text-[#F4A261] sm:text-[10px]">
                      {siteLink.badge[lang]}
                    </span>
                  )}
                </div>
                <p className="line-clamp-1 text-[11px] text-[#BFB3A8] sm:text-xs">
                  {siteLink.subtitle[lang]}
                </p>
                <p className="text-[10px] font-medium text-[#F4A261]/90 sm:text-[11px]">
                  {siteLink.handle}
                </p>
              </div>
            </div>

            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#382D32] bg-[#120F12]/80 text-[#BFB3A8] transition group-hover:border-[#F4A261]/60 group-hover:text-[#F4A261] sm:h-8 sm:w-8">
              <ArrowUpRightIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </span>
          </a>

          {/* Bloco 2: Direct Connection Bento (WhatsApp | I.Amigo side-by-side) */}
          <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
            {conversionLinks.map((item) => {
              const isIAmigo = item.action === 'open-iamigo';
              const resolvedHref = typeof item.href === 'string' ? item.href : item.href?.[lang];
              const cardClasses = `link-card group flex min-h-[90px] flex-col justify-between rounded-[20px] border p-2.5 text-left backdrop-blur-md sm:min-h-[96px] sm:p-3.5 ${
                isIAmigo
                  ? 'cursor-pointer border-[#F4A261]/35 bg-[#1A1518]/92 hover:border-[#F4A261]/75 hover:bg-[#231C20]/95'
                  : 'border-[#52B788]/30 bg-[#1A1518]/92 hover:border-[#52B788]/70 hover:bg-[#231C20]/95'
              }`;

              const inner = (
                <>
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#382D32] bg-[#120F12]/90 sm:h-9 sm:w-9">
                      {getLinkIcon(item.id, true)}
                    </div>
                    {item.badge && (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-semibold sm:text-[10px] ${
                          isIAmigo
                            ? 'border border-[#52B788]/30 bg-[#52B788]/12 text-[#7AD3A8]'
                            : 'border border-[#52B788]/30 bg-[#52B788]/12 text-[#7AD3A8]'
                        }`}
                      >
                        {isIAmigo && <span className="h-1.5 w-1.5 rounded-full bg-[#52B788]" />}
                        {item.badge[lang]}
                      </span>
                    )}
                  </div>

                  <div className="mt-1.5 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="truncate text-[12.5px] font-semibold leading-tight text-[#F5EFE6] sm:text-sm">
                        {item.title[lang]}
                      </span>
                      {!isIAmigo && (
                        <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 text-[#8D8178] transition group-hover:text-[#52B788]" />
                      )}
                    </div>
                    <p className="mt-0.5 text-[10px] leading-tight text-[#BFB3A8] sm:text-[11px]">
                      {item.subtitle[lang]}
                    </p>
                    <p className="mt-1 truncate text-[10px] font-medium text-[#F4A261]/90 sm:text-[11px]">
                      {item.handle}
                    </p>
                  </div>
                </>
              );

              if (isIAmigo) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setChatOpen(true)}
                    className={cardClasses}
                  >
                    {inner}
                  </button>
                );
              }

              return (
                <a
                  key={item.id}
                  href={resolvedHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClasses}
                >
                  {inner}
                </a>
              );
            })}
          </div>

          {/* Bloco 3: Social Bento (2x2 mobile, 4-col desktop) */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
            {socialLinks.map((item) => {
              const resolvedHref = typeof item.href === 'string' ? item.href : item.href?.[lang];
              return (
                <a
                  key={item.id}
                  href={resolvedHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-card group flex min-h-[48px] items-center justify-between gap-2 rounded-[18px] border border-[#30262B] bg-[#1A1518]/90 px-2.5 py-2 backdrop-blur-md hover:border-[#F4A261]/55 hover:bg-[#231C20]/95 sm:rounded-[20px] sm:px-3 sm:py-2.5"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#382D32] bg-[#120F12]/90 transition group-hover:border-[#F4A261]/45">
                      {getLinkIcon(item.id, true)}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-[12px] font-semibold leading-tight text-[#F5EFE6] sm:text-[12.5px]">
                        {item.title[lang]}
                      </div>
                      <div className="truncate text-[10px] font-medium text-[#8D8178] transition group-hover:text-[#F4A261] sm:text-[10.5px]">
                        {item.handle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 text-[#8D8178] transition group-hover:text-[#F4A261]" />
                </a>
              );
            })}
          </div>

          {/* Bloco 4: Secondary Quick Strip (GitHub & Email without truncation at 375px) */}
          <div className="grid grid-cols-[auto_1fr] gap-2 sm:grid-cols-2 sm:gap-2.5">
            <a
              href={OFFICIAL_URLS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#30262B] bg-[#1A1518]/90 px-3 py-1.5 text-[11px] font-medium text-[#BFB3A8] transition active:scale-95 hover:border-[#F4A261]/55 hover:text-[#F5EFE6] sm:text-xs"
            >
              <GitHubIcon className="h-3.5 w-3.5 shrink-0 text-[#F4A261]" />
              <span>GitHub @dedss22</span>
            </a>
            <a
              href={OFFICIAL_URLS.email}
              className="inline-flex min-h-[36px] min-w-0 items-center justify-center gap-1.5 rounded-full border border-[#30262B] bg-[#1A1518]/90 px-3 py-1.5 text-[11px] font-medium text-[#BFB3A8] transition active:scale-95 hover:border-[#F4A261]/55 hover:text-[#F5EFE6] sm:text-xs"
            >
              <MailIcon className="h-3.5 w-3.5 shrink-0 text-[#E76F51]" />
              <span className="truncate">andrecarvalho2@gmail.com</span>
            </a>
          </div>
        </main>

        {/* Footer with bottom-right safe pocket (pr-[72px]) for #floating-iamigo-btn */}
        <footer className="mt-1.5 flex min-h-[56px] flex-col justify-center gap-0.5 pr-[72px] text-[10.5px] text-[#8D8178] sm:mt-0 sm:min-h-0 sm:flex-row sm:items-center sm:justify-between sm:pr-0 sm:text-[11px]">
          <span>{copy.location}</span>
          <span className="font-editorial">{copy.footerEdition}</span>
        </footer>
      </div>

      {/* Floating I.Amigo Chat Bubble + Mobile Bottom Sheet */}
      <IAmigoWidget
        lang={lang}
        isOpen={chatOpen}
        onToggle={() => setChatOpen((prev) => !prev)}
        onClose={() => setChatOpen(false)}
      />
    </div>
  );
}
