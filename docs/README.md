# Documentação — Sinergia Ambiental

Índice da documentação interna da plataforma. Toda referência canônica
(marca, design, migração, arquitetura) vive aqui dentro.

## Estrutura

```
docs/
├── README.md                       (este arquivo)
├── brand/
│   ├── manual-de-marca.md          v1.2 — paleta, tipografia, escopo CFT/CRT
│   ├── logo-sinergia.svg           símbolo v3 — folha com nervura em S
│   └── design-prompt.md            briefing para Figma Make · v0 · Claude Design
└── architecture/
    └── MIGRATION.md                como mover o projeto para outro repositório
```

## Para o time de design

1. Abrir o **manual de marca** (`brand/manual-de-marca.md`) — fonte da verdade
   de paleta, tipografia, vocabulário e escopo profissional CFT/CRT/TRT.
2. Importar o **símbolo** (`brand/logo-sinergia.svg`) direto no Figma.
3. Colar o **prompt de design** (`brand/design-prompt.md`) na ferramenta de
   design assistido — começar pela homepage e pelo dashboard.

## Para o time técnico

1. README principal do repositório (`/README.md`) cobre setup, scripts e
   variáveis de ambiente.
2. Schema completo em `prisma/schema.prisma`.
3. Camada de IA em `src/lib/ai/` (mock + openai + anthropic + router + stream).
4. Integrações em `src/lib/whatsapp/` e `src/lib/obsidian/`.
5. Para migrar o repositório, ver `architecture/MIGRATION.md`.

## Versionamento da documentação

- Manual de marca segue versão própria (v1.0 → v1.1 → v1.2 → ...).
- Design prompt e símbolo acompanham a versão do manual.
- Mudanças de núcleo (logo, paleta, claim) exigem aprovação da titular:
  Luana Cristina Alves Sales — Técnica em Controle Ambiental (CRT) —
  Sinergia Consultoria Ambiental Ltda.
