# Deploy ao Cloudflare Pages — passo a passo

Este guia leva a Sinergia Ambiental de zero a produção rodando em
Cloudflare Pages, com banco Neon serverless, arquivos no R2 e
integrações OpenAI/Anthropic + WhatsApp + Notion + ClickUp.

Tempo estimado: **45 minutos** seguindo na ordem.

---

## 1. Provisionar o Postgres (Neon)

1. Criar conta em https://neon.tech (login com GitHub serve).
2. **Create Project** → região *us-east-2* (mais próxima do CF Pages padrão).
3. Copiar a **connection string** (formato `postgresql://user:password@ep-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require`).
4. Guardar — vai ser o `DATABASE_URL` do Pages.

Aplicar o schema e o seed:

```bash
# Localmente, com a string do Neon temporariamente no .env:
DATABASE_URL="postgresql://...@*.neon.tech/neondb?sslmode=require" \
  npm run db:push

DATABASE_URL="postgresql://...@*.neon.tech/neondb?sslmode=require" \
  npm run db:seed
```

O seed cria 3 planos, 10 agentes, 15+ documentos da biblioteca e o usuário
titular (`salessluana@gmail.com` / `Sinergia@2026`).

---

## 2. Criar o bucket R2

1. Cloudflare Dashboard → **R2** → *Create bucket*.
2. Nome: `sinergia-uploads`. Região: *Automatic* (East NA).
3. (Opcional) Criar `sinergia-uploads-preview` para o ambiente Preview.

O `wrangler.toml` já tem a binding com esses nomes — só criar os buckets.

---

## 3. Conectar o repositório ao Cloudflare Pages

1. Cloudflare Dashboard → **Workers & Pages** → *Create application* → *Pages*
   → *Connect to Git*.
2. Selecionar o repositório (`feliperottabatista/sinergia` se já migrou, ou
   `feliperottabatista/frb7`).
3. Build settings:
   - **Framework preset**: *None* (vamos sobrescrever).
   - **Build command**: `npx @cloudflare/next-on-pages@1`
   - **Build output directory**: `.vercel/output/static`
   - **Root directory**: deixar em branco.
4. **Environment variables** (importantíssimo configurar todas como *encrypted*):

   | Variável | Valor |
   |---|---|
   | `DATABASE_URL` | string do Neon (passo 1) |
   | `IRON_SESSION_PASSWORD` | mínimo 32 caracteres aleatórios |
   | `OPENAI_API_KEY` | (opcional, se for usar OpenAI) |
   | `ANTHROPIC_API_KEY` | (opcional, se for usar Claude) |
   | `WHATSAPP_PHONE_NUMBER_ID` | (opcional, se WhatsApp Business) |
   | `WHATSAPP_ACCESS_TOKEN` | idem |
   | `WHATSAPP_VERIFY_TOKEN` | idem |
   | `WHATSAPP_APP_SECRET` | idem |
   | `WHATSAPP_OWNER_EMAIL` | `salessluana@gmail.com` |
   | `NOTION_TOKEN` | (opcional, push de estudos pro Notion) |
   | `NOTION_PARENT_PAGE_ID` | ID da página raiz (32 chars sem hífens) |
   | `CLICKUP_TOKEN` | (opcional, tasks para estudos) |
   | `CLICKUP_LIST_ID` | ID da list no ClickUp |
   | `NEXT_PUBLIC_APP_URL` | URL pública do site |
   | `CF_PAGES` | `1` (constante, ativa o adapter Neon) |

5. **Build → Compatibility flags**: adicionar `nodejs_compat` no preset
   *Production* e *Preview*.
6. *Save and Deploy*.

---

## 4. Conectar GitHub Actions (opcional, para CI antes do deploy)

Já existe `.github/workflows/cloudflare-pages.yml` no repo. Configurar dois
secrets no GitHub → Settings → Secrets and variables → Actions:

| Secret | Onde achar |
|---|---|
| `CLOUDFLARE_API_TOKEN` | Cloudflare → My Profile → API Tokens → *Create Token* → permissão "Cloudflare Pages — Edit" |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare → Workers & Pages → barra lateral *Account ID* |

A cada push, o workflow roda typecheck + build + deploy. Pull Requests
geram preview deploys com URL única.

---

## 5. Configurar domínio próprio (opcional)

1. Cloudflare Pages → projeto → *Custom domains* → *Set up a custom domain*.
2. Apontar `sinergia.com.br` (ou subdomínio) → automático se o DNS estiver na Cloudflare.
3. Atualizar `NEXT_PUBLIC_APP_URL` para o domínio final.
4. Em WhatsApp Business → Cloud API → atualizar o webhook URL para `https://novo-dominio/api/whatsapp/webhook`.

---

## 6. Limitações conhecidas no runtime Workers

| Recurso | Status |
|---|---|
| Postgres via Prisma | ✅ via `@prisma/adapter-neon` |
| Storage de arquivos | ✅ via R2 binding |
| Extração de PDF | ✅ via `unpdf` (puro JS) |
| Extração de DOCX | ⚠️ `mammoth` precisa de polyfills — em CF devolve aviso pedindo PDF/TXT |
| Streaming SSE | ✅ funciona nativo no Workers |
| Sessões iron-session | ✅ funciona |
| WhatsApp / Notion / ClickUp | ✅ todos usam `fetch` |
| LLMs (OpenAI/Anthropic) | ✅ ambos os SDKs funcionam no Workers |

Se DOCX se tornar requisito duro, opções:
- Pré-converter no cliente (browser tem `<input>` + bibliotecas).
- Hospedar um endpoint Node separado (Vercel/Railway) só para extrair DOCX.
- Usar Cloudflare AI ou serviço externo (Microsoft Graph, Google Docs API).

---

## 7. Comandos úteis localmente

```bash
# Build local (Cloudflare adapter)
npm run cf:build

# Preview com wrangler (simula o runtime Workers)
npm run cf:preview

# Migration aplicada no Neon
DATABASE_URL="postgresql://...@*.neon.tech/..." npm run db:push

# Reset do seed
DATABASE_URL="..." npm run db:seed
```

---

## 8. Custo aproximado (free tier)

| Serviço | Free tier | Cobre |
|---|---|---|
| Cloudflare Pages | 500 builds/mês, 100k requests/dia | sobra para qualquer beta |
| Neon | 0,5 GB armazenamento, 191h compute/mês | ~1k usuários ativos |
| R2 | 10 GB storage, 1M reads/mês | milhares de PDFs |
| OpenAI/Anthropic | pay-per-use | só você define |

Tudo somado, com tráfego de início, **R$ 0/mês até a primeira centena de
usuários ativos** — Cloudflare + Neon + R2 cabem inteiros no free tier.
A partir daí, o Neon cobra ~US$ 19 (Pro) e o resto continua no free.
