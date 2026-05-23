# Sinergia Ambiental

> Consultoria ambiental com inteligência artificial.
> *Engenharia que transforma. Natureza que inspira.*

Plataforma SaaS desenhada como presente técnico para a engenheira ambiental e sanitária **Luana Sales** (Florianópolis/SC), pronta também para comercialização nacional. Reúne, em uma única superfície, agentes especialistas, análise documental e construção assistida de estudos ambientais.

## O que está dentro

- **Site institucional**: homepage, recursos, planos, oferta especial, contato, FAQ.
- **App autenticado**: dashboard, catálogo de agentes, análise de arquivos, construtor de estudos, biblioteca técnica, configurações e assinatura.
- **10 agentes especialistas** com prompts, fontes permitidas, exemplos e limitações próprios — em PT-BR técnico.
- **Análise documental** (PDF, DOCX, CSV, TXT): extração, resumo, pontos críticos, checklist, chat contextual e comparação entre versões.
- **Construtor de estudos** com 5 modelos (Simplificado, RCA, RAP, EIA/RIMA, PCA), geração assistida por seção e exportação Markdown/DOCX.
- **Biblioteca** com normas, instruções normativas, resoluções, leis, checklists e modelos — com destaque para o contexto catarinense.
- **3 planos com feature gating** centralizado: Essencial, Profissional, Escala.
- **Camada de LLM plugável**: OpenAI, Anthropic e Mock offline, com roteamento por feature/plano/agente, logs de uso e trilha de auditoria.
- **Marca completa**: paleta cromática, tipografia (Cormorant Garamond + Inter) e tokens documentados em [`docs/brand/manual-de-marca.md`](docs/brand/manual-de-marca.md).

Stack: **Next.js 14 (App Router) + TypeScript + Tailwind** • **Prisma + PostgreSQL** • **iron-session + bcrypt** • storage local com interface plugável (S3/GCS/R2).

> A IA apoia o consultor — **não substitui** a análise, a assinatura e a responsabilidade do profissional habilitado.

## Setup

### Pré-requisitos
- Node.js 20+
- PostgreSQL 14+ (local ou Docker)

Postgres via Docker:
```bash
docker run --name sinergia-pg -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres:16
```

### Instalação
```bash
cp .env.example .env
# edite .env: DATABASE_URL e IRON_SESSION_PASSWORD (mín. 32 caracteres)
npm install
npm run db:push        # cria tabelas
npm run db:seed        # 3 planos + 10 agentes + biblioteca + admin demo
npm run dev            # http://localhost:3000
```

Conta de exemplo criada pelo seed:

- **E-mail**: `admin@sinergiaambiental.local`
- **Senha**: `Sinergia@2026`
- **Plano**: Escala (todas as features liberadas)

### Variáveis de ambiente

| Variável | Obrigatória | Descrição |
|---|---|---|
| `DATABASE_URL` | sim | Conexão PostgreSQL |
| `IRON_SESSION_PASSWORD` | sim | ≥ 32 caracteres |
| `OPENAI_API_KEY` | não | habilita provider OpenAI |
| `ANTHROPIC_API_KEY` | não | habilita provider Anthropic |
| `STORAGE_DIR` | não | onde guardar uploads (padrão `./storage/uploads`) |
| `NEXT_PUBLIC_APP_NAME` | não | "Sinergia Ambiental" |
| `NEXT_PUBLIC_APP_SHORT_NAME` | não | "Sinergia" |
| `NEXT_PUBLIC_APP_TAGLINE` | não | tagline exibida |
| `NEXT_PUBLIC_APP_URL` | não | URL base usada em metadata |

Sem chaves de LLM, o `MockProvider` responde com um modelo de demonstração — é possível navegar pelo app inteiro sem custo.

## Scripts

| Comando | Função |
|---|---|
| `npm run dev` | servidor de desenvolvimento |
| `npm run build` | build de produção |
| `npm run start` | servidor de produção |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run db:push` | aplica schema sem migration |
| `npm run db:migrate` | cria migration |
| `npm run db:seed` | popula planos, agentes, biblioteca, admin |
| `npm run db:studio` | abre Prisma Studio |

## Arquitetura

```
src/
├── app/
│   ├── (marketing)/        # homepage, recursos, planos, oferta, contato, faq
│   ├── (auth)/             # entrar, cadastrar
│   ├── app/                # dashboard, agentes, arquivos, estudos, biblioteca,
│   │                       # configurações, assinatura
│   └── api/                # auth, agents, files, studies, library, plans,
│                           # subscription, contato
├── components/
│   ├── ui/                 # button, card, input, textarea, label, badge
│   ├── marketing/          # brand-mark, navbar, footer
│   └── app/                # sidebar, topbar, agent-card, agent-chat,
│                           # file-dropzone, study-wizard, plan-gate
├── lib/
│   ├── prisma.ts
│   ├── auth.ts             # iron-session + bcrypt (cookie sinergia.sid)
│   ├── session.ts          # requireUser, ensureFeature
│   ├── plans.ts            # PLANS + feature matrix
│   ├── agents.ts           # AGENTS (system prompts e metadados)
│   ├── ai/                 # types, mock, openai, anthropic, router, logger
│   ├── files/              # storage, extract, analyze
│   ├── studies/            # templates, generate, export (md + docx)
│   └── library/search.ts
├── middleware.ts           # protege /app/*
└── types/
prisma/
├── schema.prisma
└── seed.ts
docs/
└── brand/manual-de-marca.md    # paleta, tipografia, aplicações
storage/uploads/                 # criado em runtime
```

### Banco

Modelos principais: `User`, `Plan`, `Agent`, `Conversation`, `Message`, `UploadedFile` (com versionamento via `parentFileId`), `FileMessage`, `Study`, `StudySection`, `LibraryDocument`, `UsageLog`, `AuditLog`.

### Camada de IA

`src/lib/ai/router.ts`:

```ts
pickModel({ feature, planTier, agentPreference })
// → { provider, model }
```

- Se houver `ANTHROPIC_API_KEY`, usa Anthropic (haiku/sonnet conforme tier).
- Se houver `OPENAI_API_KEY`, usa OpenAI (gpt-4o-mini/gpt-4o).
- Caso contrário, `MockProvider` (resposta plausível para demo).

Cada chamada registra `UsageLog` (tokens + custo estimado) e ações sensíveis ficam em `AuditLog`.

### Feature gating

Centralizado em `src/lib/plans.ts`. Cada feature é uma flag por plano.
Backend: `ensureFeature(user, "files.analyze")` retorna 403.
UI: `<PlanGate feature="...">` mostra caminho de upgrade.

| Recurso | Essencial | Profissional | Escala |
|---|---|---|---|
| Agentes especialistas | ✓ | ✓ | ✓ |
| Agente Consultor Sênior | — | — | ✓ |
| Análise de arquivos | — | ✓ | ✓ |
| Comparação entre versões | — | ✓ | ✓ |
| Construtor de estudos | — | — | ✓ |
| Biblioteca técnica | ✓ | ✓ | ✓ |
| Busca semântica | — | — | ✓ |
| Modelo LLM premium | — | — | ✓ |
| Multiusuário | — | — | ✓ |

## Rotas da API

| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/auth/register` | cadastro + login |
| POST | `/api/auth/login` | login |
| POST | `/api/auth/logout` | logout |
| GET  | `/api/auth/session` | usuário atual |
| GET  | `/api/agents` | lista agentes ativos |
| POST | `/api/agents/[slug]/chat` | conversa com agente |
| POST | `/api/files/upload` | upload multipart |
| POST | `/api/files/[id]/analyze` | extrai, resume, gera críticos + checklist |
| POST | `/api/files/[id]/chat` | chat contextual sobre o arquivo |
| POST | `/api/files/compare` | compara duas versões |
| GET  | `/api/library` | busca + filtros + facets |
| POST | `/api/studies` | cria estudo |
| POST | `/api/studies/[id]/sections` | gera/atualiza seção (POST gera, PUT salva) |
| GET  | `/api/studies/[id]/export?format=md\|docx` | exporta |
| GET  | `/api/plans` | planos públicos |
| POST | `/api/subscription` | troca de plano |
| POST | `/api/contato` | submissão de contato |

## Marca

A identidade está documentada em [`docs/brand/manual-de-marca.md`](docs/brand/manual-de-marca.md). Resumo dos tokens canônicos:

| Token | HEX | Uso |
|---|---|---|
| Verde Floresta | `#1F3D2B` | Primária |
| Verde Mata | `#2E5A3C` | Secundária |
| Creme Papel | `#F2ECD8` | Fundo |
| Verde Sálvia | `#7C9A6E` | Acento |
| Verde Limo Claro | `#C7D9A8` | Realces |
| Areia Quente | `#E4D8B4` | Separadores |
| Carvão Vegetal | `#15201A` | Tipografia |

Tipografia: **Cormorant Garamond** (display) · **Inter** (texto) · **JetBrains Mono** (técnico).

## Roadmap

- **Fase 1 (este entregável)**: site institucional, auth, agentes, análise de arquivos, wizard de estudos, biblioteca textual, planos com gating, MockProvider funcional e OpenAI/Anthropic plugáveis, marca completa aplicada.
- **Fase 2**: streaming de respostas, embeddings + pgvector para busca semântica real, RAG por agente, base de conhecimento por organização.
- **Fase 3**: Stripe (checkout/webhook), organizações multiusuário, RBAC, convites.
- **Fase 4**: storage S3, fila para análises longas (BullMQ), painel admin, observabilidade, métricas de qualidade por agente.

## Segurança e compliance

- Senhas com bcrypt cost 12.
- Sessões em cookie `httpOnly`, `sameSite=lax`, `secure` em produção (`sinergia.sid`).
- Middleware protege `/app/*` redirecionando ao login.
- Todas as queries filtram por `userId` (segregação rígida).
- Uploads: validação de MIME + tamanho, prefixo `userId/` no storage.
- `AuditLog` captura `register`, `login`, troca de plano, upload, contato.
- Aviso permanente em footer/sidebar: a IA não substitui revisão técnica humana.

## Originalidade

Marca, copy, paleta, system prompts, modelos de estudo, biblioteca e agentes foram desenhados do zero para este projeto. Nenhum texto, asset ou estrutura foi copiado de produto concorrente — a inspiração é apenas de posicionamento.

## Licença

Uso da titular do projeto (Luana Sales) com direito de comercialização. Os textos de leis, normas e resoluções citados pertencem aos respectivos órgãos emissores.
