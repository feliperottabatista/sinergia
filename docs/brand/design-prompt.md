# Prompt de Design — Sinergia Ambiental

> Documento autocontido para colar em ferramentas de design assistido por IA
> (Figma Make, v0, Claude Design, Galileo). Cada bloco pode ser usado isolado
> ou em conjunto.
>
> **Já existem mockups SVG hi-fi de 6 telas-chave** em `docs/design/screens/`
> (homepage, dashboard, chat com streaming, análise de arquivos refinada,
> mobile com drawer, modal de onboarding). Importe direto no Figma — tudo
> editável. Veja o guia em `docs/design/README.md`.

---

## 0. Como usar

Cole o **Bloco A (briefing)** uma vez. Depois, peça à ferramenta uma tela por
vez usando o **Bloco B (telas)** e o **Bloco C (componentes)**. O **Bloco D
(estilo)** fica como referência colável em qualquer mensagem que precise
reafirmar paleta/tipografia.

---

## Bloco A · Briefing geral

```
Você vai projetar a interface da Sinergia Ambiental — uma plataforma SaaS
brasileira de consultoria ambiental técnica com inteligência artificial,
desenvolvida para a Sinergia Consultoria Ambiental Ltda. (Florianópolis/SC),
ME da Técnica em Controle Ambiental Luana Cristina Alves Sales (CRT).

Posicionamento
- Equilíbrio entre desenvolvimento e preservação, sustentado por inteligência.
- Plataforma para consultores ambientais brasileiros (técnicos, engenheiros,
  biólogos e escritórios). O escopo da empresa-titular é regulado pelo CFT
  (Resolução 110/2020) — o discurso evita verbos privativos de engenheiro
  (não usar "projetamos", "dimensionamos", "calculamos"; usar "elaboramos",
  "monitoramos", "executamos", "coordenamos").
- Responsabilização técnica via TRT (Termo de Responsabilidade Técnica).

Voz e tom
- Técnico, sereno, sem grandiloquência. Frases curtas. Verbos no presente.
- PT-BR, vocabulário regulatório correto (CONAMA, IBAMA, ICMBio, CFT, ABNT).
- A IA é instrumento — nunca protagonista. Sempre lembrar: "apoia o
  consultor, não substitui a assinatura técnica responsável."

Princípios visuais
- Silêncio visual: mais respiro do que parece necessário.
- Hierarquia tipográfica clara: um título em destaque por superfície.
- Cor com contenção: verde profundo predomina; acentos são raros.
- Materialidade: tonalidades de papel artesanal, fundos quentes — evitar o
  branco frio puro.
- Geometria orgânica: cantos com raio sutil (8 px), curvas onde houver curva.

Restrição de originalidade
- A identidade visual é original. Nenhum elemento (paleta, tipografia, copy,
  layout) deve lembrar concorrentes brasileiros do setor (ex.: Iasabia,
  GreenAnt, EcoIA, etc.). Inspiração só de POSICIONAMENTO.
```

---

## Bloco B · Telas a entregar

Pedir em ordem; cada item é um briefing curto suficiente para a ferramenta.

### B.1 · Site institucional

1. **Homepage**
   ```
   Projetar a homepage da Sinergia Ambiental.

   Estrutura:
   1. Navbar fixa com símbolo + wordmark "Sinergia Ambiental" e itens:
      Início · Recursos · Planos · Empresa · Oferta · Contato · Entrar ·
      Criar conta. Toggle de tema claro/escuro discreto.
   2. Hero em duas colunas:
      - Coluna texto: eyebrow "Consultoria ambiental + inteligência
        artificial", título em Cormorant Garamond display XL com duas linhas
        (primeira "Equilíbrio entre desenvolvimento e preservação,",
        segunda em itálico Verde Mata "sustentado por inteligência."),
        subtítulo em Inter Body, dois CTAs ("Começar agora" sólido,
        "Conhecer planos" outline).
      - Coluna visual: card flutuante de demonstração de um agente
        (eyebrow "Agente de Legislação Ambiental", pergunta da consultora
        e resposta do agente em PT-BR técnico citando CONAMA 357/2005 e
        a Lei estadual SC 14.675/2009).
   3. Linha de KPI em 3 colunas: "10 agentes técnicos", "5 modelos de
      estudo", "PT-BR — normas e referências brasileiras".
   4. Grid de funcionalidades (6 cards com ícone outline): Catálogo de
      agentes; Análise técnica de documentos; Construtor de estudos;
      Biblioteca técnica viva; Provedores de IA plugáveis; Auditoria e
      segregação.
   5. Catálogo de agentes (6 cards): Geral Ambiental, Legislação,
      Meio Físico/Recursos Hídricos, Vegetação, Fauna, Efluentes.
   6. Pricing em 3 colunas (Essencial R$79, Profissional R$199 destacado,
      Escala R$499) com lista de features.
   7. Casos de uso (3 cards com thumbnail de vídeo placeholder):
      "RAPP em um turno", "Revisão técnica de LO", "Inventário florestal".
   8. FAQ (6 itens em accordion).
   9. CTA final com fundo discreto sinergia-curve.
   10. Footer com bloco de contatos reais (e-mail, WhatsApp, IG, LinkedIn)
       e linha legal "Sinergia Consultoria Ambiental Ltda. — ME optante
       pelo Simples Nacional. CNAE principal 7490-1/99."
   ```

2. **Página Empresa (`/empresa`)** — apresentação institucional com
   missão, valores (chips), 8 serviços oferecidos em grid, 5 diferenciais
   técnicos com bullet ›, e bloco final com escopo legal CFT/CRT/TRT.

3. **Planos (`/precos`)** — pricing detalhado + tabela comparativa.

4. **Recursos (`/recursos`)** — visão técnica do catálogo, com card por
   agente exibindo área, temperatura, fontes permitidas e limitações.

5. **Oferta (`/oferta`)** — hero centralizado "Três meses de Profissional
   pelo valor do Essencial", 3 bullets, regras da oferta, CTA duplo.

6. **Contato (`/contato`)** — formulário à direita, contatos reais à
   esquerda com ícones (e-mail, WhatsApp clicável, IG, atendimento, sede).

7. **FAQ (`/faq`)** — accordion com 6 perguntas.

8. **Entrar / Cadastrar** — formulários sóbrios, simétricos, com símbolo
   da marca no topo.

### B.2 · App autenticado

9. **Shell do app** — sidebar Verde Floresta de 264 px com símbolo +
   wordmark, navegação (Dashboard, Agentes, Análise de Arquivos, Estudos
   Ambientais, Biblioteca, WhatsApp, Configurações, Assinatura) com
   lâmina vertical Verde Limo Claro de 3 px à esquerda no item ativo;
   topbar com saudação, badge de plano, toggle de tema e botão de logout;
   rodapé do sidebar com microtexto em itálico "A IA apoia o consultor —
   não substitui a assinatura técnica responsável."

10. **Dashboard** — 4 cards superiores (tokens do mês com barra de
    progresso, arquivos analisados, estudos em andamento, conversas
    recentes), grid de atalhos rápidos (6 ícones com label), feed
    "Atividade recente" e card lateral "Lembrete de TRT" em Verde Sálvia
    8%.

11. **Agentes (`/app/agentes`)** — filtros por área no topo (chips), grid
    de cards 3×4 com nome (Cormorant Display 2xl), área, descrição, badge
    Premium quando aplicável, footer com botão "Conversar".

12. **Detalhe do agente (`/app/agentes/[slug]`)** — duas colunas: lateral
    com metadados (especialidade, área, temperatura, fontes permitidas,
    limitações, perguntas-exemplo clicáveis); central com painel de chat
    estilo conversa (balão do usuário em Areia Quente alinhado à direita,
    balão do agente em Verde Sálvia 8% sobre Creme alinhado à esquerda;
    input com botão de enviar e contador de tokens discreto; pé com
    disclaimer de TRT).

13. **Análise de arquivos (`/app/arquivos`)** — dropzone grande no topo
    ("Solte aqui PDF, DOCX, CSV ou TXT — até 25 MB"), lista de arquivos
    em tabela com status (uploaded/extracting/analyzed), badge de
    versão, ações (Analisar, Comparar versão, Excluir).

14. **Detalhe de arquivo (`/app/arquivos/[id]`)** — abas (Resumo, Pontos
    críticos, Checklist, Chat sobre o documento, Versões); Pontos
    críticos como lista de itens com nível de severidade colorido
    (terracota/âmbar/verde); Checklist como itens marcáveis com
    referência normativa.

15. **Estudos (`/app/estudos`)** — lista de estudos com badge de modelo
    (LAS/RAS/PCA/RAPP/EIA-RIMA), botão "Novo estudo" abrindo o wizard.

16. **Wizard de estudo (`/app/estudos/novo`)** — stepper horizontal em 6
    etapas (Identificação · Localização · Meio físico · Biótico /
    Socioeconômico · Impactos · Mitigação), formulário sereno, barra
    inferior com "Voltar / Avançar".

17. **Editor de estudo (`/app/estudos/[id]`)** — lista de seções como
    cards expansíveis, cada um com botões "Gerar com IA" e "Salvar";
    barra superior com título, modelo, e ações de export
    (.md, .docx, Obsidian).

18. **Biblioteca (`/app/biblioteca`)** — busca grande, filtros por órgão
    (CONAMA, IBAMA, ICMBio, ABNT, ALESC), tema e tipo; resultados em
    cards com badge de tipo e tags.

19. **WhatsApp (`/app/whatsapp`)** — três blocos: status da integração
    (Conectado/Pendente), contatos cadastrados com agente padrão,
    histórico de conversas; abrir conversa leva a tela de balões.

20. **Configurações** — perfil, preferência de tema, gestão de chave de
    LLM por usuário (opcional), gestão da integração WhatsApp, exportar
    dados, excluir conta.

21. **Assinatura** — plano atual em destaque, comparativo de planos
    abaixo, histórico de cobranças (placeholder), botão "Trocar de
    plano".

---

## Bloco C · Componentes base

Pedir uma única vez para a ferramenta materializar o sistema.

```
Crie um sistema de componentes (design system) chamado "Sinergia UI" com:

Tipografia
- font-display: Cormorant Garamond (300, 400, 500). Itálicos permitidos.
- font-sans: Inter (400, 500, 600).
- font-mono: JetBrains Mono.
- Escala: Display XL 64/4rem, Display L 48/3rem, Display M 32/2rem,
  Headline 24, Title 18, Body 16, Caption 13, Micro 11.

Paleta (HSL e HEX)
- Verde Floresta #1F3D2B (primária)
- Verde Mata     #2E5A3C (secundária)
- Creme Papel    #F2ECD8 (fundo claro)
- Verde Sálvia   #7C9A6E (acento)
- Verde Limo Claro #C7D9A8 (realces)
- Areia Quente   #E4D8B4 (separadores)
- Pedra          #5B6B5A (texto auxiliar)
- Carvão Vegetal #15201A (texto)
- Funcionais: Âmbar #B58A3A, Terracota #A24A37, Águia #3E7A4E,
  Rio #3B6E7A.
- Modo escuro: fundo #0F1A14, superfície #15211A, borda #26342B,
  texto #EDE4C8, marca em Limo Claro #C7D9A8.

Componentes a entregar
- Symbol: duas folhas espelhadas em círculo de respiração 1 pt,
  traço 1.6 pt em Verde Floresta. No escuro, troca para Limo Claro.
- Wordmark "Sinergia Ambiental" com "Sinergia" Cormorant Regular e
  "Ambiental" Cormorant Light, tracking +20.
- Botões: primário (sólido Verde Floresta sobre Creme), secundário
  (outline 1 px Verde Floresta), ghost (sem borda, hover Areia Quente).
- Card: borda 1 px Areia Quente, raio 12 px, sombra mínima.
- Badge: pill, variantes default/secondary/success/warning/destructive.
- Input/Textarea/Select: borda 1 px Areia Quente, foco em Verde Mata.
- Stepper: numérico, ativo em Verde Floresta com underline 2 px.
- Chat bubble: usuário (Areia Quente, direita), agente (Verde Sálvia
  8%, esquerda).
- Sidebar item ativo: lâmina vertical Verde Limo Claro 3 px + fundo
  Creme Papel.
- Curva da sinergia: gradiente radial 18% Sálvia → transparente,
  como assinatura discreta no canto inferior esquerdo de heros e CTAs.

Geometria e espaço
- Raios: 4/8/12/20 px (sm/md/lg/xl).
- Sombras: minimalistas; preferir bordas a sombras.
- Container max-width 1200 px, gutter 24 px.
```

---

## Bloco D · Resumo de estilo (colar quando precisar reafirmar)

```
Estilo Sinergia Ambiental:
- Paleta Verde Floresta #1F3D2B + Creme Papel #F2ECD8 + Sálvia #7C9A6E.
- Tipografia Cormorant Garamond (display) + Inter (texto) + JetBrains Mono.
- Cantos 8–12 px. Bordas em Areia Quente #E4D8B4 sobre Creme.
- Tom técnico-sereno, PT-BR, sem emojis, sem gradientes diagonais.
- Símbolo: duas folhas espelhadas em círculo, traço 1.6 pt.
- Acentos: Verde Limo Claro #C7D9A8 em hover e estados ativos.
- Funcional: Âmbar #B58A3A (alerta), Terracota #A24A37 (erro),
  Águia #3E7A4E (sucesso), Rio #3B6E7A (informação).
- Espaço generoso. Hierarquia tipográfica forte.
- Modo escuro: fundo #0F1A14, marca em #C7D9A8.
```

---

## Bloco E · Referências de mood (para um agente que entende imagem)

Caso a ferramenta aceite descrição de mood/referências:

```
Mood
- Caderneta de campo de pesquisador ambiental.
- Papel pólen, tinta de impressão a seco, tipografia editorial.
- Luz natural difusa de manhã em mata atlântica.
- Mapas topográficos antigos com curvas finas.
- Interfaces de software técnico sóbrio (Linear, Notion, Stripe Docs)
  reinterpretadas com paleta vegetal.

Anti-mood
- Verde-neon, esmeraldas saturadas, eco-cliché.
- Globo terrestre estilizado, mãos segurando muda, raio com folha.
- Gradientes diagonais "sustentáveis", glow, neumorphism.
- Tipografia condensada futurista.
```

---

## Bloco F · Lista de telas em uma única mensagem (para Figma Make)

Caso a ferramenta gere o produto inteiro de uma vez:

```
Gere o produto Sinergia Ambiental em Next.js + Tailwind com as telas:

PÚBLICAS
1. /              homepage com hero, KPI, funcionalidades, agentes,
                  pricing, casos, FAQ, CTA, footer
2. /recursos      grid técnico do catálogo
3. /precos        pricing + tabela comparativa
4. /empresa       institucional (missão, valores, serviços, escopo CFT)
5. /oferta        oferta de lançamento
6. /contato       form + contatos reais
7. /faq           accordion
8. /entrar        login
9. /cadastrar     signup com seleção de plano

APP AUTENTICADO (com sidebar fixa)
10. /app/dashboard         cards de uso + atalhos + atividade
11. /app/agentes           grid filtrável
12. /app/agentes/[slug]    chat + metadados
13. /app/arquivos          dropzone + tabela
14. /app/arquivos/[id]     abas Resumo/Críticos/Checklist/Chat/Versões
15. /app/estudos           lista
16. /app/estudos/novo      wizard 6 etapas
17. /app/estudos/[id]      editor de seções com export
18. /app/biblioteca        busca + filtros
19. /app/whatsapp          contatos + histórico
20. /app/whatsapp/[id]     conversa em balões
21. /app/configuracoes     perfil, tema, integrações
22. /app/assinatura        plano + comparativo

Use a paleta, tipografia e tom descritos no Bloco A e D.
Linguagem: PT-BR. Modo claro/escuro. Responsivo.
```

---

*Pronto para colar.* Sugestão: começar pela homepage e pelo dashboard —
são as duas que carregam o sistema visual inteiro e dão o "olho" do
projeto. Depois iterar nas demais usando o Bloco D para manter
consistência.
