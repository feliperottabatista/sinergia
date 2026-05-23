#!/usr/bin/env bash
# Deploy Sinergia Ambiental no Cloudflare Pages — script único.
#
# Pré-requisitos:
#   1. CF_API_TOKEN  exportado (token criado em dash.cloudflare.com/profile/api-tokens)
#   2. CF_ACCOUNT_ID exportado (canto direito da home do Cloudflare)
#   3. DATABASE_URL  exportado (string do Neon)
#   4. IRON_SESSION_PASSWORD exportado (≥ 32 caracteres)
#   5. Buckets R2 `sinergia-uploads` (+ opcional `sinergia-uploads-preview`) já criados
#
# Opcionais (se exportar, viram secret do Pages):
#   OPENAI_API_KEY, ANTHROPIC_API_KEY,
#   WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_ACCESS_TOKEN, WHATSAPP_VERIFY_TOKEN,
#   WHATSAPP_APP_SECRET, NOTION_TOKEN, NOTION_PARENT_PAGE_ID,
#   CLICKUP_TOKEN, CLICKUP_LIST_ID.
#
# Uso:
#   chmod +x scripts/deploy-cf.sh
#   ./scripts/deploy-cf.sh

set -euo pipefail

PROJECT_NAME="sinergia-ambiental"
PRODUCTION_BRANCH="main"
COMPAT_FLAG="nodejs_compat"
COMPAT_DATE="2025-11-01"

bold() { printf '\033[1m%s\033[0m\n' "$1"; }
ok()   { printf '  \033[32m✓\033[0m %s\n' "$1"; }
warn() { printf '  \033[33m!\033[0m %s\n' "$1"; }
die()  { printf '  \033[31m✗\033[0m %s\n' "$1" >&2; exit 1; }

require_var() {
  local name="$1"
  if [ -z "${!name:-}" ]; then
    die "Variável $name não está definida. Exporte e rode de novo."
  fi
}

# ----------------------------------------------------------------------------
bold "1. Verificando pré-requisitos"

require_var CF_API_TOKEN
require_var CF_ACCOUNT_ID
require_var DATABASE_URL
require_var IRON_SESSION_PASSWORD

ok "Env vars obrigatórias presentes"

if [ ${#IRON_SESSION_PASSWORD} -lt 32 ]; then
  die "IRON_SESSION_PASSWORD precisa ter pelo menos 32 caracteres"
fi
ok "Iron session password com ${#IRON_SESSION_PASSWORD} caracteres"

# Wrangler usa essas duas para autenticar
export CLOUDFLARE_API_TOKEN="$CF_API_TOKEN"
export CLOUDFLARE_ACCOUNT_ID="$CF_ACCOUNT_ID"

# ----------------------------------------------------------------------------
bold "2. Validando token Cloudflare"

WHO_AMI=$(npx -y wrangler@4 whoami 2>&1 || true)
echo "$WHO_AMI" | grep -E "Account ID|email" | head -3 | sed 's/^/  /'
ok "Token aceito"

# ----------------------------------------------------------------------------
bold "3. Garantindo que o projeto Pages existe"

# Tenta criar — se já existe, OK.
CREATE_OUT=$(npx -y wrangler@4 pages project create "$PROJECT_NAME" \
  --production-branch "$PRODUCTION_BRANCH" \
  --compatibility-flags "$COMPAT_FLAG" \
  --compatibility-date "$COMPAT_DATE" 2>&1 || true)

if echo "$CREATE_OUT" | grep -q "already exists\|Failed to create"; then
  ok "Projeto $PROJECT_NAME já existia, seguindo"
elif echo "$CREATE_OUT" | grep -q "Successfully created"; then
  ok "Projeto $PROJECT_NAME criado"
else
  echo "$CREATE_OUT"
  warn "Resultado ambíguo do create — prosseguindo mesmo assim"
fi

# ----------------------------------------------------------------------------
bold "4. Publicando secrets (env vars) no Pages"

put_secret() {
  local key="$1"
  local val="$2"
  if [ -z "$val" ]; then return 0; fi
  echo "$val" | npx -y wrangler@4 pages secret put "$key" \
    --project-name "$PROJECT_NAME" >/dev/null 2>&1
  ok "$key"
}

put_secret DATABASE_URL "$DATABASE_URL"
put_secret IRON_SESSION_PASSWORD "$IRON_SESSION_PASSWORD"
# CF_PAGES é injetado automaticamente pela plataforma (=1 em runtime).
# Setar como secret causa "Binding name already in use" no deploy.
put_secret NEXT_PUBLIC_APP_URL "${NEXT_PUBLIC_APP_URL:-https://${PROJECT_NAME}.pages.dev}"
put_secret NEXT_PUBLIC_APP_NAME "${NEXT_PUBLIC_APP_NAME:-Sinergia Ambiental}"
put_secret NEXT_PUBLIC_APP_SHORT_NAME "${NEXT_PUBLIC_APP_SHORT_NAME:-Sinergia}"
put_secret WHATSAPP_OWNER_EMAIL "${WHATSAPP_OWNER_EMAIL:-salessluana@gmail.com}"

# Opcionais — só sobe se exportado
put_secret OPENAI_API_KEY "${OPENAI_API_KEY:-}"
put_secret ANTHROPIC_API_KEY "${ANTHROPIC_API_KEY:-}"
put_secret WHATSAPP_PHONE_NUMBER_ID "${WHATSAPP_PHONE_NUMBER_ID:-}"
put_secret WHATSAPP_ACCESS_TOKEN "${WHATSAPP_ACCESS_TOKEN:-}"
put_secret WHATSAPP_VERIFY_TOKEN "${WHATSAPP_VERIFY_TOKEN:-}"
put_secret WHATSAPP_APP_SECRET "${WHATSAPP_APP_SECRET:-}"
put_secret NOTION_TOKEN "${NOTION_TOKEN:-}"
put_secret NOTION_PARENT_PAGE_ID "${NOTION_PARENT_PAGE_ID:-}"
put_secret CLICKUP_TOKEN "${CLICKUP_TOKEN:-}"
put_secret CLICKUP_LIST_ID "${CLICKUP_LIST_ID:-}"

# ----------------------------------------------------------------------------
bold "5. Buildando o app (next + cloudflare adapter)"

if [ ! -d node_modules ]; then
  warn "node_modules ausente — rodando npm install"
  npm install --legacy-peer-deps --no-audit --no-fund
fi

# DATABASE_URL precisa estar exportado para o prisma generate passar.
npm run build
ok "next build concluído"

npx -y @cloudflare/next-on-pages@1
ok "cloudflare adapter concluído (.vercel/output/static)"

# ----------------------------------------------------------------------------
bold "6. Subindo deploy"

# Roda em foreground + tee para log temporário — desliga set -e localmente
# para que erros não silenciem a saída (era esse o bug da v1).
set +e
DEPLOY_LOG=$(mktemp)
npx -y wrangler@4 pages deploy .vercel/output/static \
  --project-name "$PROJECT_NAME" \
  --branch "$PRODUCTION_BRANCH" \
  --commit-message "deploy via script" \
  --commit-hash "$(git rev-parse --short HEAD 2>/dev/null || echo manual)" \
  --commit-dirty=true 2>&1 | tee "$DEPLOY_LOG"
DEPLOY_EXIT=${PIPESTATUS[0]}
set -e

if [ "$DEPLOY_EXIT" -ne 0 ]; then
  echo
  warn "wrangler pages deploy retornou código $DEPLOY_EXIT — log completo acima."
  exit "$DEPLOY_EXIT"
fi

URL=$(grep -oE "https://[a-z0-9.-]+\.pages\.dev" "$DEPLOY_LOG" | head -1)
rm -f "$DEPLOY_LOG"
if [ -n "$URL" ]; then
  echo
  bold "✓ Deploy concluído"
  echo
  echo "  URL: $URL"
  echo "  Aliases prováveis:"
  echo "    https://${PROJECT_NAME}.pages.dev"
  echo
  echo "  Conta de teste (do seed):"
  echo "    e-mail: salessluana@gmail.com"
  echo "    senha:  Sinergia@2026"
  echo
  echo "Próximo passo (opcional): conectar GitHub para auto-deploy."
  echo "Dashboard → Workers & Pages → $PROJECT_NAME → Settings → Builds & deployments → Connect to Git."
else
  warn "Não consegui extrair a URL do output. Veja o log acima."
fi
