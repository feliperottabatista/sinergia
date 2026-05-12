export type StudyTemplateKey = "rapido" | "rca" | "rap" | "eia_rima" | "pca";

export interface StudyTemplate {
  key: StudyTemplateKey;
  title: string;
  description: string;
  sections: { key: string; title: string; hint: string }[];
}

export const STUDY_TEMPLATES: StudyTemplate[] = [
  {
    key: "rapido",
    title: "Estudo Ambiental Simplificado",
    description: "Estrutura enxuta para diagnóstico inicial e propostas comerciais.",
    sections: [
      { key: "identificacao", title: "1. Identificação do empreendimento", hint: "Nome, CNPJ, atividade, porte, localização sintética." },
      { key: "localizacao", title: "2. Localização e área de influência", hint: "Coordenadas, AID/AII/ADA, bacia, município." },
      { key: "meio_fisico", title: "3. Meio físico", hint: "Clima, geologia, solos, hidrologia." },
      { key: "meio_biotico", title: "4. Meio biótico", hint: "Vegetação, fauna terrestre e aquática, UCs próximas." },
      { key: "socioeconomico", title: "5. Meio socioeconômico", hint: "População, infraestrutura, comunidades tradicionais." },
      { key: "impactos", title: "6. Impactos identificados", hint: "Matriz simplificada com fases e meios." },
      { key: "mitigacao", title: "7. Medidas mitigadoras e programas", hint: "Medidas por impacto, responsáveis, indicadores." },
      { key: "conclusao", title: "8. Conclusão", hint: "Viabilidade ambiental preliminar e recomendações." },
    ],
  },
  {
    key: "rca",
    title: "Relatório de Controle Ambiental (RCA)",
    description: "Para atividades de baixo a médio impacto.",
    sections: [
      { key: "identificacao", title: "1. Identificação", hint: "Empreendedor, RT, atividade." },
      { key: "caracterizacao", title: "2. Caracterização do empreendimento", hint: "Processo produtivo, insumos, produtos, resíduos." },
      { key: "localizacao", title: "3. Localização e legislação aplicável", hint: "Zoneamento, APP, UC, normas federais e estaduais." },
      { key: "meio_fisico", title: "4. Diagnóstico do meio físico", hint: "Clima, geologia, hidrologia, qualidade do ar e ruído." },
      { key: "meio_biotico", title: "5. Diagnóstico do meio biótico", hint: "Vegetação e fauna." },
      { key: "socioeconomico", title: "6. Diagnóstico socioeconômico", hint: "Dados IBGE e contexto local." },
      { key: "impactos", title: "7. Análise de impactos", hint: "Matriz com magnitude, importância, abrangência." },
      { key: "mitigacao", title: "8. Medidas e programas", hint: "Medidas mitigadoras, compensatórias e PMA." },
      { key: "conclusao", title: "9. Conclusão e ART", hint: "Conclusão técnica e responsáveis." },
    ],
  },
  {
    key: "rap",
    title: "Relatório Ambiental Preliminar (RAP)",
    description: "Para licenciamento de atividades de impacto local em estados que adotam RAP.",
    sections: [
      { key: "identificacao", title: "1. Identificação", hint: "Empreendedor, RTs, equipe técnica." },
      { key: "caracterizacao", title: "2. Caracterização do empreendimento", hint: "Justificativa, processos, alternativas locacionais." },
      { key: "diagnostico", title: "3. Diagnóstico ambiental", hint: "Visão integrada de físico, biótico e socioeconômico." },
      { key: "impactos", title: "4. Identificação e avaliação de impactos", hint: "Metodologia, matriz, prognóstico." },
      { key: "mitigacao", title: "5. Medidas mitigadoras e programas", hint: "Plano de gestão ambiental." },
      { key: "monitoramento", title: "6. Plano de monitoramento", hint: "Indicadores, periodicidade, responsáveis." },
      { key: "conclusao", title: "7. Conclusão", hint: "Viabilidade e recomendações." },
    ],
  },
  {
    key: "eia_rima",
    title: "EIA/RIMA",
    description: "Estrutura macro para Estudo de Impacto Ambiental e Relatório de Impacto.",
    sections: [
      { key: "info_gerais", title: "1. Informações gerais", hint: "Empreendedor, equipe, histórico, alternativas." },
      { key: "objetivos", title: "2. Objetivos e justificativa", hint: "Necessidade, inserção regional, alternativas tecnológicas e locacionais." },
      { key: "caracterizacao", title: "3. Caracterização do empreendimento", hint: "Etapas, cronograma, mão de obra, infraestrutura." },
      { key: "area_influencia", title: "4. Definição das áreas de influência", hint: "ADA, AID, AII por meio." },
      { key: "diagnostico_fisico", title: "5. Diagnóstico do meio físico", hint: "Detalhamento por componente." },
      { key: "diagnostico_biotico", title: "6. Diagnóstico do meio biótico", hint: "Detalhamento por componente." },
      { key: "diagnostico_social", title: "7. Diagnóstico socioeconômico e cultural", hint: "Comunidades, patrimônio, economia." },
      { key: "impactos", title: "8. Identificação e avaliação de impactos", hint: "Metodologia robusta com matrizes e cenários." },
      { key: "prognostico", title: "9. Prognóstico ambiental", hint: "Cenários com e sem o projeto." },
      { key: "mitigacao", title: "10. Medidas mitigadoras, compensatórias e programas", hint: "Plano Básico Ambiental (PBA)." },
      { key: "monitoramento", title: "11. Programas de monitoramento", hint: "Indicadores, métodos, periodicidade." },
      { key: "conclusao", title: "12. Conclusão e RIMA", hint: "Síntese acessível ao público." },
    ],
  },
  {
    key: "pca",
    title: "Plano de Controle Ambiental (PCA)",
    description: "Para acompanhamento operacional após licenciamento.",
    sections: [
      { key: "identificacao", title: "1. Identificação e LO vigente", hint: "Empreendedor, RT, número da licença." },
      { key: "diagnostico", title: "2. Diagnóstico atual", hint: "Situação dos meios físico, biótico e socioeconômico." },
      { key: "programas", title: "3. Programas de controle", hint: "Efluentes, resíduos, emissões, ruído, fauna, vegetação." },
      { key: "monitoramento", title: "4. Monitoramento", hint: "Cronograma, parâmetros, responsáveis." },
      { key: "emergencias", title: "5. Plano de emergência", hint: "Cenários, comunicação, mitigação." },
      { key: "conclusao", title: "6. Conclusão", hint: "Atendimento às condicionantes." },
    ],
  },
];

export function findTemplate(key: string): StudyTemplate | undefined {
  return STUDY_TEMPLATES.find((t) => t.key === key);
}
