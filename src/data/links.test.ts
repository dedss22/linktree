import { describe, expect, it } from 'vitest';
import { OFFICIAL_URLS, PRIMARY_LINKS, UI_COPY } from './links.js';

describe('andrecarvalho-links configuration', () => {
  it('contains all required primary destinations and Linktree WhatsApp tracking message', () => {
    const ids = PRIMARY_LINKS.map((item) => item.id);
    expect(ids).toEqual([
      'site',
      'whatsapp',
      'iamigo',
      'instagram',
      'linkedin',
      'twitter',
      'facebook',
    ]);
    expect(OFFICIAL_URLS.site).toBe('https://www.andrecarvalhodev.com.br/');
    expect(OFFICIAL_URLS.instagram).toBe('https://www.instagram.com/andrebcmoreir/');
    expect(OFFICIAL_URLS.linkedin).toBe(
      'https://www.linkedin.com/in/andre-carvalho-developer?utm_source=share_via&utm_content=profile&utm_medium=member_android'
    );
    expect(OFFICIAL_URLS.twitter).toBe('https://x.com/dedss22');
    expect(OFFICIAL_URLS.facebook).toBe('https://www.facebook.com/share/1NAuDMPyMq/');
    expect(OFFICIAL_URLS.whatsapp.pt).toContain('wa.me/5531984996219');
    expect(decodeURIComponent(OFFICIAL_URLS.whatsapp.pt)).toContain('Linktree');
    expect(decodeURIComponent(OFFICIAL_URLS.whatsapp.en)).toContain('Linktree');
  });

  it('uses personal, non-commercial tone across PT and EN copy', () => {
    const serialized = JSON.stringify({ UI_COPY, PRIMARY_LINKS, whatsapp: OFFICIAL_URLS.whatsapp }).toLowerCase();
    expect(serialized).not.toContain('orçamento');
    expect(serialized).not.toContain('quotes');
    expect(serialized).not.toContain('disponível para projetos');
    expect(serialized).not.toContain('available for projects');
    expect(serialized).not.toContain('paralelo 17');
  });
});
