import { Lang, OFFICIAL_URLS } from '../data/links.js';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export interface IAmigoResponse {
  reply: string;
  mode: 'online' | 'local';
}

function buildLocalFallback(text: string, lang: Lang): string {
  const lower = text.toLowerCase();

  if (lang === 'en') {
    if (lower.includes('project') || lower.includes('idea') || lower.includes('work') || lower.includes('site')) {
      return "Nice! André loves tinkering with web experiments, code and creative ideas. You can check his stuff on andrecarvalhodev.com.br or say hi on WhatsApp anytime!";
    }
    if (lower.includes('music') || lower.includes('movie') || lower.includes('song')) {
      return "For a chill vibe, try some lo-fi beats, Khruangbin, or Daft Punk's 'Random Access Memories'. For movies, 'Arrival' or 'Into the Spider-Verse' never miss!";
    }
    if (lower.includes('day')) {
      return "My day has been great — cruising along with a warm cup of coffee! How is your day going?";
    }
    return "I'm running in Local Buddy Mode right now, so I'm keeping it cozy! Feel free to chat here, drop André a hello on WhatsApp, or open the full I.Amigo page anytime.";
  }

  if (lower.includes('projeto') || lower.includes('ideia') || lower.includes('criativ') || lower.includes('site')) {
    return 'Massa! O André adora testar ideias, código e experimentos digitais. Dá uma olhada lá em andrecarvalhodev.com.br ou manda um oi direto pra ele no WhatsApp!';
  }
  if (lower.includes('música') || lower.includes('musica') || lower.includes('filme')) {
    return 'Pra curtir de boa, recomendo um som tipo Khruangbin, lo-fi ou "Random Access Memories" do Daft Punk! De filme, "A Chegada" ou "Aranhaverso" são sempre ótimas pedidas.';
  }
  if (lower.includes('dia')) {
    return 'Meu dia tá ótimo por aqui, rodando lisinho com um café passado! E o seu, como está sendo?';
  }
  return 'Estou no Modo Amigo Local por enquanto, mas continuo por aqui :)! Se quiser mandar um oi direto pro André, é só clicar no WhatsApp aqui na página.';
}

export async function sendToIAmigo(
  history: ChatMessage[],
  lang: Lang
): Promise<IAmigoResponse> {
  const payloadMessages = history.slice(-14).map((m) => ({
    role: m.role,
    content: m.content,
  }));

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 9000);

  try {
    const res = await fetch(OFFICIAL_URLS.iamigoWorker, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: payloadMessages, lang }),
      signal: controller.signal,
    });

    const data = (await res.json()) as { reply?: string };
    if (res.ok && typeof data.reply === 'string' && data.reply.trim().length > 0) {
      return { reply: data.reply.trim(), mode: 'online' };
    }

    if (res.status === 429 && typeof data.reply === 'string' && data.reply.trim().length > 0) {
      return { reply: data.reply.trim(), mode: 'local' };
    }
  } catch {
    // Fallback to local buddy mode when offline or origin not yet allowlisted
  } finally {
    window.clearTimeout(timer);
  }

  const lastUser = [...history].reverse().find((m) => m.role === 'user')?.content ?? '';
  return {
    reply: buildLocalFallback(lastUser, lang),
    mode: 'local',
  };
}
