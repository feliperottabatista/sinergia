# Documentação — Sinergia Ambiental

Índice da documentação interna da plataforma. Toda referência canônica
(marca, design, migração, arquitetura) vive aqui dentro.

## Estrutura

```
docs/
├── README.md                       (este arquivo)
├── brand/
│   ├── manual-de-marca.md          v1.2 — referência textual (paleta, escopo CFT)
│   ├── logo-sinergia.svg           símbolo oficial v4 (duas folhas + círculo)
│   └── design-prompt.md            briefing para Figma Make · v0 · Claude Design
├── design/
│   ├── README.md                   guia de handoff para o time de design
│   └── screens/                    6 mockups SVG hi-fi (homepage, dashboard,
│                                   chat streaming, análise refinada, mobile, onboarding)
│                                   + PNGs renderizados em 1600 px
└── architecture/
    ├── MIGRATION.md                como mover o projeto para outro repositório
    └── CLOUDFLARE.md               deploy passo a passo: CF Pages + Neon + R2

public/manual-de-marca/             Deck editorial v1.2 — 27 slides 1920×1080
├── index.html                       servido em /manual-de-marca/ (interativo,
│                                    teclado ←/→, scaling automático)
├── print.html                       versão print para Save as PDF
├── styles.css                       tokens canônicos da marca
└── deck-stage.js                    web component <deck-stage>
```

O **deck oficial** vive em `public/manual-de-marca/`. Quando o app está rodando,
acesse `http://localhost:3000/manual-de-marca/` para ver os 27 spreads editoriais
(capa, manifesto, paleta, tipografia, logo, aplicações, escopo CFT, governança).
A versão `.md` em `docs/brand/manual-de-marca.md` segue como referência textual
rápida — útil para grep, edição e citação no código.

## Para o time de design

1. Abrir o **pacote de design** (`design/README.md`) — guia de handoff
   com os 6 mockups das telas-chave e instruções de como entregar
   para Figma Make / v0 / Claude Design.
2. Importar o **símbolo** (`brand/logo-sinergia.svg`) e os **mockups**
   (`design/screens/*.svg`) direto no Figma — todos vetoriais.
3. Usar o **manual de marca** (`brand/manual-de-marca.md`) como fonte
   da verdade de paleta, tipografia, vocabulário e escopo profissional
   CFT/CRT/TRT.
4. Colar o **prompt de design** (`brand/design-prompt.md`) na
   ferramenta de design assistido — começar pela homepage e pelo
   dashboard.

## Para o time técnico

1. README principal do repositório (`/README.md`) cobre setup, scripts e
   variáveis de ambiente.
2. Schema completo em `prisma/schema.prisma`.
3. Camada de IA em `src/lib/ai/` (mock + openai + anthropic + router +
   stream).
4. Integrações em `src/lib/whatsapp/` e `src/lib/obsidian/`.
5. Para migrar o repositório para `feliperottabatista/sinergia` ou
   outro destino, ver `architecture/MIGRATION.md`.

## Versionamento da documentação

- Manual de marca segue versão própria (v1.0 → v1.1 → v1.2 → ...).
- Mockups de design acompanham o estado atual do código — atualizar a
  cada mudança visual de núcleo.
- Mudanças de núcleo (logo, paleta, claim) exigem aprovação da titular:
  Luana Cristina Alves Sales — Técnica em Controle Ambiental (CRT) —
  Sinergia Consultoria Ambiental Ltda.
