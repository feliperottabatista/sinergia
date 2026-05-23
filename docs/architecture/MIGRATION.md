# Migração para o repositório próprio da Sinergia

Este projeto nasceu no repositório de trabalho `feliperottabatista/frb7`.
A casa definitiva é **`feliperottabatista/sinergia`** (ou qualquer
namespace que a Sinergia Consultoria Ambiental adotar).

Este guia descreve como transferir o histórico completo, manter as
referências e reapontar o ambiente de deploy.

---

## 1. Pré-requisitos

- Acesso de **maintainer** ao repositório de origem (`frb7`) e ao
  repositório de destino (`sinergia`).
- `git` instalado localmente.
- Token GitHub com escopo `repo` se houver branches privadas.

---

## 2. Migração com histórico completo (recomendado)

Clona o repositório de origem como espelho e empurra para o destino:

```bash
# 1. Clone mirror — preserva todas as branches, tags e refs
git clone --mirror https://github.com/feliperottabatista/frb7.git
cd frb7.git

# 2. Aponta para o novo repositório
git remote set-url --push origin https://github.com/feliperottabatista/sinergia.git

# 3. Empurra tudo (branches + tags)
git push --mirror
```

Depois disso o `sinergia` tem o histórico inteiro do projeto.

### Alternativa enxuta (só a branch de trabalho)

Se você só quer levar a branch de desenvolvimento sem o resto:

```bash
git clone https://github.com/feliperottabatista/frb7.git sinergia
cd sinergia
git checkout claude/env-consulting-saas-3Hvwe
git remote set-url origin https://github.com/feliperottabatista/sinergia.git
git push -u origin claude/env-consulting-saas-3Hvwe
git push origin main      # opcional, se quiser levar o main também
```

---

## 3. Após a migração

1. **Atualize a descrição do repositório** no GitHub:
   > Plataforma SaaS de consultoria ambiental com IA — Sinergia
   > Consultoria Ambiental Ltda. (Florianópolis · SC).
2. **Defina a branch padrão** como `main` (ou outra, conforme convenção).
3. **Habilite branch protection** em `main`: PRs obrigatórios, status
   checks do CI antes do merge.
4. **Arquive ou marque como deprecated** o repositório `frb7`, deixando
   um README apontando para o novo endereço.

### Secrets e variáveis de ambiente

No novo repositório, copie/registre os mesmos secrets de produção:

| Secret | Uso |
|---|---|
| `DATABASE_URL` | Conexão PostgreSQL |
| `IRON_SESSION_PASSWORD` | Cookie de sessão (≥ 32 caracteres) |
| `OPENAI_API_KEY` | Provedor LLM OpenAI |
| `ANTHROPIC_API_KEY` | Provedor LLM Anthropic (com prompt caching) |
| `WHATSAPP_PHONE_NUMBER_ID` | Cloud API da Meta |
| `WHATSAPP_ACCESS_TOKEN` | Access token permanente |
| `WHATSAPP_VERIFY_TOKEN` | Token de assinatura do webhook |
| `WHATSAPP_APP_SECRET` | Para verificação HMAC do webhook |
| `WHATSAPP_OWNER_EMAIL` | E-mail do consultor titular |
| `STORAGE_DIR` | Pasta de uploads (ou bucket equivalente) |
| `NEXT_PUBLIC_APP_URL` | URL pública |

---

## 4. Reapontar deploy

Se o deploy estava ligado ao `frb7`:

- **Vercel / Railway / Render**: importe o novo repositório, copie as
  variáveis de ambiente e refaça o link com o domínio de produção.
- **Próprio servidor**: atualize a URL do `git remote` no diretório de
  deploy (`git remote set-url origin ...`) e refaça o `git pull`.

---

## 5. Rastreabilidade

A pasta `docs/` contém toda a documentação canônica da marca, do design
e da arquitetura. Mantenha-a versionada junto com o código — a estrutura
abaixo permanece a mesma:

```
docs/
├── README.md
├── brand/
│   ├── manual-de-marca.md
│   ├── logo-sinergia.svg
│   └── design-prompt.md
└── architecture/
    └── MIGRATION.md      (este arquivo)
```

Sempre que houver mudança de núcleo na marca (paleta, claim, símbolo) ou
no escopo legal (atualização CFT/CRT), bumpe a versão do manual e
registre no changelog no topo do arquivo.
