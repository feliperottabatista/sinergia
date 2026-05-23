import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/passwords";
import { AGENTS } from "../src/lib/agents";
import { PLANS } from "../src/lib/plans";

const prisma = new PrismaClient();

const LIBRARY_DOCS = [
  {
    title: "Resolução CONAMA 001/1986",
    agency: "CONAMA",
    type: "resolucao",
    topic: "licenciamento",
    reference: "Resolução nº 001, de 23 de janeiro de 1986",
    summary:
      "Define critérios e diretrizes gerais para uso e implementação da Avaliação de Impacto Ambiental como um dos instrumentos da PNMA.",
    tags: ["eia", "rima", "aia"],
  },
  {
    title: "Resolução CONAMA 237/1997",
    agency: "CONAMA",
    type: "resolucao",
    topic: "licenciamento",
    reference: "Resolução nº 237, de 19 de dezembro de 1997",
    summary:
      "Regulamenta os procedimentos e critérios utilizados no licenciamento ambiental, definindo competências federal, estadual e municipal.",
    tags: ["licenciamento", "competencia"],
  },
  {
    title: "Resolução CONAMA 357/2005",
    agency: "CONAMA",
    type: "resolucao",
    topic: "recursos_hidricos",
    reference: "Resolução nº 357, de 17 de março de 2005",
    summary:
      "Dispõe sobre a classificação dos corpos de água e diretrizes ambientais para o seu enquadramento, além dos padrões de qualidade.",
    tags: ["agua", "enquadramento", "qualidade"],
  },
  {
    title: "Resolução CONAMA 430/2011",
    agency: "CONAMA",
    type: "resolucao",
    topic: "efluentes",
    reference: "Resolução nº 430, de 13 de maio de 2011",
    summary:
      "Complementa e altera a CONAMA 357/05 quanto às condições e padrões de lançamento de efluentes.",
    tags: ["efluentes", "lancamento"],
  },
  {
    title: "Lei 6.938/1981 — Política Nacional do Meio Ambiente",
    agency: "Congresso Nacional",
    type: "lei",
    topic: "marco_legal",
    reference: "Lei nº 6.938, de 31 de agosto de 1981",
    summary:
      "Institui a PNMA, seus instrumentos (incluindo licenciamento e AIA) e o SISNAMA.",
    tags: ["pnma", "sisnama"],
  },
  {
    title: "Lei 9.605/1998 — Crimes Ambientais",
    agency: "Congresso Nacional",
    type: "lei",
    topic: "infracoes",
    reference: "Lei nº 9.605, de 12 de fevereiro de 1998",
    summary:
      "Dispõe sobre sanções penais e administrativas derivadas de condutas e atividades lesivas ao meio ambiente.",
    tags: ["sancoes", "crimes"],
  },
  {
    title: "Lei 12.651/2012 — Código Florestal",
    agency: "Congresso Nacional",
    type: "lei",
    topic: "vegetacao",
    reference: "Lei nº 12.651, de 25 de maio de 2012",
    summary:
      "Estabelece normas gerais sobre a proteção da vegetação, áreas de preservação permanente, reserva legal e CAR.",
    tags: ["app", "reserva-legal", "car"],
  },
  {
    title: "LC 140/2011",
    agency: "Congresso Nacional",
    type: "lei_complementar",
    topic: "licenciamento",
    reference: "Lei Complementar nº 140, de 8 de dezembro de 2011",
    summary:
      "Fixa normas de cooperação entre União, Estados, DF e Municípios para o exercício da competência comum em matéria ambiental.",
    tags: ["competencia", "cooperacao"],
  },
  {
    title: "Portaria MMA 148/2022 — Espécies ameaçadas",
    agency: "MMA",
    type: "portaria",
    topic: "fauna_flora",
    reference: "Portaria MMA nº 148, de 7 de junho de 2022",
    summary:
      "Atualiza as Listas Nacionais Oficiais de Espécies da Fauna e da Flora Ameaçadas de Extinção.",
    tags: ["ameacadas", "icmbio"],
  },
  {
    title: "ABNT NBR ISO 14001:2015",
    agency: "ABNT",
    type: "norma",
    topic: "gestao",
    reference: "NBR ISO 14001:2015",
    summary:
      "Sistemas de Gestão Ambiental — requisitos com orientações para uso.",
    tags: ["sga", "iso", "gestao"],
  },
  {
    title: "IN ICMBio 03/2014 — SISBIO",
    agency: "ICMBio",
    type: "instrucao_normativa",
    topic: "fauna_flora",
    reference: "Instrução Normativa nº 03, de 1 de setembro de 2014",
    summary:
      "Regulamenta o Sistema de Autorização e Informação em Biodiversidade — SISBIO.",
    tags: ["sisbio", "fauna"],
  },
  {
    title: "Checklist de licenciamento — Posto revendedor",
    agency: "Sinergia Ambiental",
    type: "checklist",
    topic: "licenciamento",
    reference: "Modelo interno v1",
    summary:
      "Lista de verificação para licenciamento de posto revendedor de combustíveis (LP/LI/LO).",
    tags: ["posto", "combustivel", "checklist"],
  },
  {
    title: "Modelo de matriz de aspectos e impactos (ISO 14001)",
    agency: "Sinergia Ambiental",
    type: "modelo",
    topic: "gestao",
    reference: "Modelo interno v1",
    summary:
      "Planilha modelo para levantamento de aspectos e impactos com critérios de significância.",
    tags: ["iso14001", "aspectos-impactos"],
  },
  {
    title: "Modelo RAPP — Relatório Anual de Atividades Potencialmente Poluidoras",
    agency: "Sinergia Ambiental",
    type: "modelo",
    topic: "gestao",
    reference: "Modelo interno v1",
    summary:
      "Estrutura para preenchimento do RAPP no CTF/IBAMA, com checklist por atividade e roteiro de coleta de dados.",
    tags: ["rapp", "ctf", "ibama"],
  },
  {
    title: "Modelo PGRS — Plano de Gerenciamento de Resíduos Sólidos",
    agency: "Sinergia Ambiental",
    type: "modelo",
    topic: "residuos",
    reference: "Modelo interno v1",
    summary:
      "Roteiro de PGRS conforme Lei 12.305/2010, com matriz de geração, classificação, destinação e indicadores de monitoramento.",
    tags: ["pgrs", "residuos", "pnrs"],
  },
  {
    title: "Lei estadual SC 14.675/2009 — Código Estadual do Meio Ambiente",
    agency: "ALESC",
    type: "lei",
    topic: "licenciamento",
    reference: "Lei nº 14.675, de 13 de abril de 2009",
    summary:
      "Institui o Código Estadual do Meio Ambiente de Santa Catarina e o Sistema Estadual de Gestão Ambiental.",
    tags: ["sc", "ima", "licenciamento-estadual"],
  },
  {
    title: "Lei 9.433/1997 — Política Nacional de Recursos Hídricos",
    agency: "Congresso Nacional",
    type: "lei",
    topic: "recursos_hidricos",
    reference: "Lei nº 9.433, de 8 de janeiro de 1997",
    summary:
      "Institui a PNRH, cria o SINGREH e disciplina a outorga de uso de recursos hídricos.",
    tags: ["pnrh", "outorga"],
  },
  {
    title: "ABNT NBR 10.004:2004 — Resíduos sólidos",
    agency: "ABNT",
    type: "norma",
    topic: "residuos",
    reference: "NBR 10.004:2004",
    summary: "Classificação de resíduos sólidos quanto aos riscos potenciais ao meio ambiente e à saúde pública.",
    tags: ["residuos", "classificacao"],
  },
];

async function main() {
  console.log("→ Seed iniciando...");

  // PLANOS
  for (const p of PLANS) {
    await prisma.plan.upsert({
      where: { slug: p.slug },
      create: {
        slug: p.slug,
        name: p.name,
        priceCents: p.priceCents,
        currency: p.currency,
        description: p.description,
        features: p.features,
        monthlyTokens: p.monthlyTokens,
        modelTier: p.modelTier,
      },
      update: {
        name: p.name,
        priceCents: p.priceCents,
        description: p.description,
        features: p.features,
        monthlyTokens: p.monthlyTokens,
        modelTier: p.modelTier,
      },
    });
  }
  console.log(`  ✓ ${PLANS.length} planos`);

  // AGENTES
  for (const a of AGENTS) {
    await prisma.agent.upsert({
      where: { slug: a.slug },
      create: {
        slug: a.slug,
        name: a.name,
        description: a.description,
        specialty: a.specialty,
        systemPrompt: a.systemPrompt,
        exampleQuestions: a.exampleQuestions,
        allowedSources: a.allowedSources,
        limitations: a.limitations,
        temperature: a.temperature,
        responseMode: a.responseMode,
        modelPreferred: a.modelPreferred,
        area: a.area,
        isPremium: a.isPremium,
      },
      update: {
        name: a.name,
        description: a.description,
        specialty: a.specialty,
        systemPrompt: a.systemPrompt,
        exampleQuestions: a.exampleQuestions,
        allowedSources: a.allowedSources,
        limitations: a.limitations,
        temperature: a.temperature,
        responseMode: a.responseMode,
        modelPreferred: a.modelPreferred,
        area: a.area,
        isPremium: a.isPremium,
      },
    });
  }
  console.log(`  ✓ ${AGENTS.length} agentes`);

  // BIBLIOTECA
  for (const d of LIBRARY_DOCS) {
    const existing = await prisma.libraryDocument.findFirst({
      where: { title: d.title },
    });
    if (existing) {
      await prisma.libraryDocument.update({
        where: { id: existing.id },
        data: { ...d, tags: d.tags },
      });
    } else {
      await prisma.libraryDocument.create({ data: { ...d, tags: d.tags } });
    }
  }
  console.log(`  ✓ ${LIBRARY_DOCS.length} documentos da biblioteca`);

  // CONTA TITULAR — Luana Sales (proprietária da Sinergia Consultoria Ambiental)
  const ownerEmail = "salessluana@gmail.com";
  const ownerPassword = "Sinergia@2026";
  const escalaPlan = await prisma.plan.findUnique({ where: { slug: "escala" } });

  // Hash recalculado a cada seed para garantir compatibilidade com o ITER
  // suportado pelo runtime (Cloudflare Workers limita PBKDF2 a 100k).
  const passwordHash = await hashPassword(ownerPassword);
  await prisma.user.upsert({
    where: { email: ownerEmail },
    create: {
      email: ownerEmail,
      name: "Luana Cristina Alves Sales",
      role: "ADMIN",
      passwordHash,
      planId: escalaPlan?.id,
    },
    update: {
      planId: escalaPlan?.id,
      name: "Luana Cristina Alves Sales",
      passwordHash,
    },
  });
  console.log(`  ✓ Titular: ${ownerEmail} / ${ownerPassword} (plano Escala)`);

  console.log("→ Seed concluído.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
