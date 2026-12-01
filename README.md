# André Carvalho — Linktree & I.Amigo

Página pessoal e artística de links (**Nocturnal SOPRO**) com layout estático em tela única (`100dvh`, sem scroll vertical no celular e no desktop), alternância **PT | EN** e **balãozinho flutuante da I.Amigo** conectado ao Worker de IA com fallback local.

## Links Incluídos

- **Meu Site:** `https://www.andrecarvalhodev.com.br/`
- **WhatsApp:** `(31) 98499-6219` com mensagem inicial identificando a origem no Linktree (`"Oi André! Vim pelo seu Linktree :)"`)
- **I.Amigo (Card + Balãozinho flutuante):** chat ao vivo (`https://i-amigo.andrebalbino2.workers.dev/chat`) com chips rápidos, fallback para *Modo Amigo Local* e atalho para `https://www.andrecarvalhodev.com.br/i-amigo.html`
- **Instagram:** `@andrebcmoreir`
- **LinkedIn:** `/in/andre-carvalho-developer`
- **Twitter / X:** `@dedss22`
- **Facebook:** `https://www.facebook.com/share/1NAuDMPyMq/`
- **GitHub & E-mail:** atalhos rápidos no rodapé

## Desenvolvimento Local

```bash
npm install
npm run dev
```

Verificação e build de produção:

```bash
npm run typecheck
npm run test
npm run build
```

> **Dica:** se publicar em um subdomínio separado (ex.: `links.andrecarvalhodev.com.br`), inclua essa origem na variável `ALLOWED_ORIGINS` do Worker da `I.Amigo` para manter as respostas online sem cair no modo local.
