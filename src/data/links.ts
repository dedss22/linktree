export type Lang = 'pt' | 'en';

export const OFFICIAL_URLS = {
  site: 'https://www.andrecarvalhodev.com.br/',
  whatsapp: {
    pt: 'https://wa.me/5531984996219?text=Oi%20Andr%C3%A9!%20Vim%20pelo%20seu%20Linktree%20%3A)',
    en: 'https://wa.me/5531984996219?text=Hey%20Andr%C3%A9!%20Came%20from%20your%20Linktree%20%3A)',
  },
  instagram: 'https://www.instagram.com/andrebcmoreir/',
  linkedin:
    'https://www.linkedin.com/in/andre-carvalho-developer?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  twitter: 'https://x.com/dedss22',
  facebook: 'https://www.facebook.com/share/1NAuDMPyMq/',
  github: 'https://github.com/dedss22',
  email: 'mailto:andrecarvalho2@gmail.com',
  iamigoFullscreen: 'https://www.andrecarvalhodev.com.br/i-amigo.html',
  iamigoWorker: 'https://i-amigo.andrebalbino2.workers.dev/chat',
} as const;

export interface LinkItem {
  id: 'site' | 'whatsapp' | 'iamigo' | 'instagram' | 'linkedin' | 'twitter' | 'facebook';
  href?: string | Record<Lang, string>;
  action?: 'open-iamigo';
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  handle: string;
  badge?: Record<Lang, string>;
  featured?: boolean;
}

export const PRIMARY_LINKS: LinkItem[] = [
  {
    id: 'site',
    href: OFFICIAL_URLS.site,
    featured: true,
    title: {
      pt: 'Meu Site',
      en: 'My Website',
    },
    subtitle: {
      pt: 'Projetos, experimentos e rabiscos digitais',
      en: 'Projects, experiments & digital sketches',
    },
    handle: 'andrecarvalhodev.com.br',
    badge: {
      pt: 'Casa na web',
      en: 'Web home',
    },
  },
  {
    id: 'whatsapp',
    href: OFFICIAL_URLS.whatsapp,
    title: {
      pt: 'WhatsApp',
      en: 'WhatsApp',
    },
    subtitle: {
      pt: 'Papo direto (avisa que veio do Linktree)',
      en: 'Say hi directly (tagged from Linktree)',
    },
    handle: '(31) 98499-6219',
    badge: {
      pt: 'Manda um oi',
      en: 'Say hi',
    },
  },
  {
    id: 'iamigo',
    action: 'open-iamigo',
    title: {
      pt: 'I.Amigo',
      en: 'I.Amigo',
    },
    subtitle: {
      pt: 'Minha I.A Amiga — papo leve, música ou ideias',
      en: 'My AI Buddy — casual chat, music or ideas',
    },
    handle: 'Sua I.A Amiga',
    badge: {
      pt: 'Online',
      en: 'Online',
    },
  },
  {
    id: 'instagram',
    href: OFFICIAL_URLS.instagram,
    title: {
      pt: 'Instagram',
      en: 'Instagram',
    },
    subtitle: {
      pt: 'Dia a dia, música e registros soltos',
      en: 'Daily life, music & candid moments',
    },
    handle: '@andrebcmoreir',
  },
  {
    id: 'linkedin',
    href: OFFICIAL_URLS.linkedin,
    title: {
      pt: 'LinkedIn',
      en: 'LinkedIn',
    },
    subtitle: {
      pt: 'Trajetória, código e conexões',
      en: 'Journey, code & connections',
    },
    handle: '/in/andre-carvalho-developer',
  },
  {
    id: 'twitter',
    href: OFFICIAL_URLS.twitter,
    title: {
      pt: 'Twitter / X',
      en: 'Twitter / X',
    },
    subtitle: {
      pt: 'Ideias soltas, código e experimentos',
      en: 'Random thoughts, code & experiments',
    },
    handle: '@dedss22',
  },
  {
    id: 'facebook',
    href: OFFICIAL_URLS.facebook,
    title: {
      pt: 'Facebook',
      en: 'Facebook',
    },
    subtitle: {
      pt: 'Perfil pessoal e atualizações',
      en: 'Personal profile & updates',
    },
    handle: 'facebook.com/andrecarvalho',
  },
];

export const UI_COPY = {
  pt: {
    brand: 'andré carvalho',
    copyLink: 'Copiar link',
    copied: 'Link copiado!',
    tagline: 'código · café · ideias',
    role: 'Porto Seguro, BA • @dedss22',
    bio: 'Meu cantinho na internet — projetos, redes sociais e a I.Amigo pra trocar uma ideia.',
    location: 'Porto Seguro, BA · Brasil',
    iamigo: {
      title: 'I.Amigo',
      subtitle: 'Sua I.A Amiga',
      statusOnline: 'Online',
      statusLocal: 'Modo Amigo Local',
      welcome: 'Sou I.Amigo, sua I.A Amiga :). Vamos conversar sobre o que hoje?!',
      placeholder: 'Escreva sua mensagem...',
      newChat: 'Nova conversa',
      fullscreen: 'Abrir em tela cheia',
      close: 'Fechar chat da I.Amigo',
      openBubble: 'Abrir chat da I.Amigo',
      chips: [
        'Como foi o seu dia?',
        'Me indica uma música ou filme?',
        'Bateu uma dúvida aleatória...',
        'Bora trocar uma ideia criativa?',
      ],
      hint: 'Enter envia • papo aberto com a I.Amigo',
    },
    footerEdition: 'feito com calma ✦ 2026',
  },
  en: {
    brand: 'andré carvalho',
    copyLink: 'Copy link',
    copied: 'Link copied!',
    tagline: 'code · coffee · ideas',
    role: 'Porto Seguro, BA • @dedss22',
    bio: 'My little corner on the web — projects, socials, and I.Amigo to chat anytime.',
    location: 'Porto Seguro, BA · Brazil',
    iamigo: {
      title: 'I.Amigo',
      subtitle: 'Your AI Buddy',
      statusOnline: 'Online',
      statusLocal: 'Local Buddy Mode',
      welcome: "I'm I.Amigo, your AI Buddy :). What shall we talk about today?!",
      placeholder: 'Type anything to chat...',
      newChat: 'New chat',
      fullscreen: 'Open fullscreen',
      close: 'Close I.Amigo chat',
      openBubble: 'Open I.Amigo chat',
      chips: [
        'How was your day?',
        'Recommend a song or movie?',
        'Random question popped up...',
        'Want to brainstorm something fun?',
      ],
      hint: 'Enter sends • open chat with I.Amigo',
    },
    footerEdition: 'crafted with care ✦ 2026',
  },
} as const;
