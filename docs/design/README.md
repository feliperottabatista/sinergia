# Pacote de Design — Sinergia Ambiental

Tudo o que o time de design (Figma Make, v0, Claude Design ou humano)
precisa para entregar a versão visual final do produto.

## Deck editorial oficial

O manual de marca completo, em formato visual de 27 slides 1920×1080, vive em
`public/manual-de-marca/` e fica acessível em `/manual-de-marca/` quando o app
está rodando. É a peça canônica para handoff, apresentações e PDF.

- `index.html` — visualizador interativo (←/→ navegam, R reseta, click no
  thumbnail rail abre slide específico).
- `print.html` — versão um-slide-por-página para `File → Print → Save as PDF`.
- `styles.css` e `deck-stage.js` — sistema de design + web component reusável.

## O que tem aqui

```
docs/design/
├── README.md              (este arquivo — visão geral + handoff)
└── screens/
    ├── 01-homepage.svg / .png             site institucional · hero + KPI + funcionalidades + pricing
    ├── 02-dashboard.svg / .png            app · saudação + KPIs com sparkline + atalhos + painéis
    ├── 03-chat-streaming.svg / .png       app · chat com streaming SSE + caret pulsante + metadados laterais
    ├── 04-file-analysis.svg / .png        app · análise refinada com pontos críticos coloridos + checklist + chat
    ├── 05-mobile.svg / .png               mobile · drawer fechado vs aberto (390 × 844)
    └── 06-onboarding.svg / .png           app · modal de onboarding (passo 2 de 5)
```

Os SVGs são vetoriais — abra direto no Figma (File → Import) que tudo
(tipografia, cores, formas) entra editável. Os PNGs servem como
referência rápida.

## Como entregar para a ferramenta de design

1. **Cole o briefing geral** (`docs/brand/design-prompt.md`, Bloco A) na
   ferramenta como contexto inicial.
2. **Importe os SVGs** das telas correspondentes ao que vai produzir.
3. **Anexe o manual de marca** (`docs/brand/manual-de-marca.md`) como
   fonte da verdade da paleta, tipografia, vocabulário e escopo
   profissional (CFT/CRT/TRT).
4. **Itere por tela**, usando o Bloco D do prompt (resumo de estilo) em
   cada nova mensagem para manter consistência.

## O que ainda não está em SVG (próximas rodadas, se quiser)

- Catálogo de agentes (`/app/agentes`)
- Wizard de estudo (`/app/estudos/novo`)
- Editor de estudo com exportação Obsidian
- Biblioteca técnica com filtros
- WhatsApp inbox + conversa
- Configurações
- Assinatura

A lógica é a mesma das telas já entregues — paleta, sidebar, topbar,
cards. Reaproveite componentes do `docs/brand/design-prompt.md` Bloco C
(Sistema de componentes Sinergia UI).

## Cores canônicas (referência rápida)

| Token | HEX | Uso |
|---|---|---|
| `sa.forest` | `#1F3D2B` | Primária |
| `sa.mata` | `#2E5A3C` | Secundária |
| `sa.paper` | `#F2ECD8` | Fundo claro |
| `sa.paper-soft` | `#FAF6E8` | Superfície |
| `sa.sage` | `#7C9A6E` | Acento |
| `sa.lichen` | `#C7D9A8` | Realce + marca no escuro |
| `sa.sand` | `#E4D8B4` | Separadores |
| `sa.stone` | `#5B6B5A` | Texto auxiliar |
| `sa.charcoal` | `#15201A` | Texto + fundo escuro |
| `sa.eagle` | `#3E7A4E` | Sucesso |
| `sa.terracotta` | `#A24A37` | Erro / risco alto |
| `sa.amber` | `#B58A3A` | Atenção |
| `sa.river` | `#3B6E7A` | Informação |

## Tipografia

- **Display**: Cormorant Garamond (300, 400, 500) — serifa editorial.
- **Sans**: Inter (400, 500, 600) — interface e corpo.
- **Mono**: JetBrains Mono — números, código, referências normativas.
