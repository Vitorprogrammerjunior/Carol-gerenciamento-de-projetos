// ─────────────────────────────────────────────────────────────
// Dados do projeto fictício: Clínica Flow
// Sistema Inteligente de Gestão de Clínicas — Hub do Cricaré
// ─────────────────────────────────────────────────────────────

export const project = {
  name: "Clínica Flow",
  tagline: "Sistema Inteligente de Gestão de Clínicas",
  code: "HUB-2025-001",
  version: "1.0",
  start: "01/04/2025",
  end: "30/09/2025",
  manager: "Lucas Mendes",
  sponsor: "Hub do Cricaré",
  client: "Clínica Saúde Plena (Projeto Piloto) — São Mateus, ES",
  status: "Em Execução",
  budget: 48000,
  approvedAt: "20/03/2025",
};

export const objectives = [
  {
    metric: "100%",
    label: "Eliminação de papel",
    description: "Eliminar integralmente o uso de fichas e prontuários físicos",
  },
  {
    metric: "-30%",
    label: "Tempo de atendimento",
    description: "Reduzir o tempo médio de atendimento por paciente",
  },
  {
    metric: "1",
    label: "Plataforma única",
    description: "Centralizar agendamentos, prontuários e financeiro",
  },
  {
    metric: "LGPD",
    label: "Conformidade total",
    description: "Garantir conformidade no tratamento de dados de pacientes",
  },
];

export const scope = {
  inScope: [
    "Agendamento digital de consultas",
    "Prontuário eletrônico do paciente",
    "Emissão de receitas e laudos digitais",
    "Controle financeiro básico",
    "Painel administrativo web",
    "Integração com planos de saúde",
  ],
  outScope: [
    "Aplicativo mobile nativo",
    "Telemedicina / videoconsulta",
    "Módulo de farmácia ou estoque",
    "Suporte 24h pós-implantação",
  ],
};

export const milestones = [
  { n: 1, title: "Kickoff & Levantamento de Requisitos", date: "01–15 Abr 2025", owner: "Lucas Mendes" },
  { n: 2, title: "Protótipo de Interface (UI/UX)", date: "16–30 Abr 2025", owner: "Designer / Dev" },
  { n: 3, title: "Desenvolvimento — Módulo Agendamento", date: "01–31 Mai 2025", owner: "Dev Backend" },
  { n: 4, title: "Desenvolvimento — Prontuário & Financeiro", date: "01–30 Jun 2025", owner: "Dev Full Stack" },
  { n: 5, title: "Testes, QA e Ajustes", date: "01–31 Jul 2025", owner: "QA / Dev" },
  { n: 6, title: "Implantação Piloto (1 clínica)", date: "01–31 Ago 2025", owner: "Lucas Mendes" },
  { n: 7, title: "Treinamento da Equipe Clínica", date: "01–15 Set 2025", owner: "Dev + Suporte" },
  { n: 8, title: "Go-Live & Encerramento do Projeto", date: "30 Set 2025", owner: "Lucas Mendes" },
];

export const budgetBreakdown = [
  { category: "Desenvolvimento de Software", value: 24000, pct: 50 },
  { category: "Design UI/UX", value: 6000, pct: 12.5 },
  { category: "Infraestrutura & Hospedagem", value: 4800, pct: 10 },
  { category: "Testes & QA", value: 4800, pct: 10 },
  { category: "Treinamento & Implantação", value: 4800, pct: 10 },
  { category: "Reserva de Contingência", value: 3600, pct: 7.5 },
];

export const risks = [
  {
    risk: "Resistência da equipe clínica ao sistema",
    probability: "Alta",
    impact: "Alto",
    mitigation: "Treinamento intensivo e suporte on-site",
  },
  {
    risk: "Atrasos no levantamento de requisitos",
    probability: "Média",
    impact: "Médio",
    mitigation: "Reuniões semanais de alinhamento",
  },
  {
    risk: "Problemas de integração de dados legados",
    probability: "Média",
    impact: "Alto",
    mitigation: "Análise prévia de dados e migração faseada",
  },
  {
    risk: "Estouro de orçamento",
    probability: "Baixa",
    impact: "Alto",
    mitigation: "Reserva de 7,5% + controle semanal",
  },
];

export const team = [
  { name: "Lucas Mendes", role: "Gerente de Projeto & Product Owner" },
  { name: "Ana Paula Costa", role: "Desenvolvedora Full Stack" },
  { name: "Rafael Torres", role: "Designer UI/UX" },
  { name: "Carla Souza", role: "QA & Testes" },
  { name: "Dr. Henrique Lima", role: "Representante da Clínica Parceira" },
];

// ─────────────────────────────────────────────────────────────
// EAP — Estrutura Analítica do Projeto (WBS)
// ─────────────────────────────────────────────────────────────

export type WorkPackage = {
  id: string;
  title: string;
  tasks: string[];
};

export type EapPhase = {
  id: string;
  title: string;
  iconKey: string;
  color: string;
  packages: WorkPackage[];
};

export const eap: EapPhase[] = [
  {
    id: "1.0",
    title: "Iniciação do Projeto",
    iconKey: "rocket",
    color: "emerald",
    packages: [
      {
        id: "1.1",
        title: "Identificar Stakeholders",
        tasks: ["Identificar a problemática", "Mapear as partes interessadas", "Registrar expectativas"],
      },
      {
        id: "1.2",
        title: "Definir Objetivos Estratégicos",
        tasks: ["O que se deseja alcançar", "Qual o resultado final desejado", "Definir critérios de sucesso"],
      },
      {
        id: "1.3",
        title: "Aprovar o Projeto",
        tasks: ["Elaborar Project Charter", "Obter assinatura do patrocinador", "Comunicar autorização formal"],
      },
    ],
  },
  {
    id: "2.0",
    title: "Planejamento do Projeto",
    iconKey: "clipboard-list",
    color: "teal",
    packages: [
      {
        id: "2.1",
        title: "Levantamento de Requisitos",
        tasks: ["Requisitos funcionais", "Requisitos não funcionais", "Estrutura para suportar o projeto"],
      },
      {
        id: "2.2",
        title: "Planejar Cronograma",
        tasks: ["Definição de etapas", "Planejamento de design/dev", "Definição de metas e prazos"],
      },
      {
        id: "2.3",
        title: "Estimativa de Custos",
        tasks: ["Valor de desenvolvimento", "Valor de design/UX", "Controle de limite", "Reserva de urgência"],
      },
      {
        id: "2.4",
        title: "Planejamento de Riscos",
        tasks: ["O que pode dar errado", "Definição de rotas alternativas", "Matriz probabilidade × impacto"],
      },
      {
        id: "2.5",
        title: "Planejamento da Comunicação",
        tasks: ["Definir meios de comunicação com stakeholders", "Cadência de reuniões e reports"],
      },
    ],
  },
  {
    id: "3.0",
    title: "Design e Prototipação",
    iconKey: "palette",
    color: "cyan",
    packages: [
      {
        id: "3.1",
        title: "Pesquisa de Experiência do Usuário (UX Research)",
        tasks: ["Entender a necessidade do usuário", "Ajuste de interface ao fluxo da clínica"],
      },
      {
        id: "3.2",
        title: "Criação de Wireframes",
        tasks: ["Definir o esqueleto das telas", "Ajuste de responsividade", "Compatibilidade entre dispositivos"],
      },
      {
        id: "3.3",
        title: "Desenvolvimento do Design Visual (UI)",
        tasks: ["Estética visual", "Tipografia", "Paleta de cores"],
      },
      {
        id: "3.4",
        title: "Validação com Stakeholders",
        tasks: ["Mostrar protótipo aos interessados", "Mostrar funcionalidades", "Aprovação / rejeição"],
      },
      {
        id: "3.5",
        title: "Ajustes e Aprovação do Protótipo",
        tasks: ["Alterações de acordo com o feedback", "Correção até o modelo final"],
      },
    ],
  },
  {
    id: "4.0",
    title: "Desenvolvimento",
    iconKey: "settings",
    color: "violet",
    packages: [
      {
        id: "4.1",
        title: "Estruturação da Arquitetura do Sistema",
        tasks: ["Definição da arquitetura", "Decisão de stack", "Documentação e versionamento"],
      },
      {
        id: "4.2",
        title: "Módulo de Agendamento",
        tasks: ["Desenvolvimento de telas", "Arquitetura back-end e front-end", "Definição da rota employer"],
      },
      {
        id: "4.3",
        title: "Módulo Financeiro",
        tasks: ["Telas e privilégios do financeiro", "Arquitetura back-end e front-end", "Implementação de API do banco"],
      },
      {
        id: "4.4",
        title: "Painel Administrativo",
        tasks: ["Telas e privilégios administrativos", "Arquitetura back-end e front-end", "Roles definidas"],
      },
      {
        id: "4.5",
        title: "Implementação de Segurança e LGPD",
        tasks: ["Criptografia de dados sensíveis", "Controle de acesso por perfil", "Trilhas de auditoria"],
      },
      {
        id: "4.6",
        title: "Integração entre Módulos",
        tasks: ["Comunicação entre serviços", "Testes de integração contínua"],
      },
      {
        id: "4.7",
        title: "Versionamento e Controle de Código",
        tasks: ["Git flow", "Code review", "Pipeline de CI/CD"],
      },
    ],
  },
  {
    id: "5.0",
    title: "Testes e Qualidade",
    iconKey: "flask-conical",
    color: "fuchsia",
    packages: [
      {
        id: "5.1",
        title: "Planejamento de Testes",
        tasks: ["Definição de tecnologias de teste", "Tipos de testes unitários", "Automatização de testes"],
      },
      {
        id: "5.2",
        title: "Testes Funcionais",
        tasks: ["Teste de código", "Validação de funções"],
      },
      {
        id: "5.3",
        title: "Testes de Usabilidade",
        tasks: ["Teste de paths", "Testes de velocidade"],
      },
      {
        id: "5.4",
        title: "Testes de Segurança",
        tasks: ["Teste de acesso de rotas", "Teste de SQL Injection", "Simulação de ataques"],
      },
      {
        id: "5.5",
        title: "Correção de Bugs",
        tasks: ["Correção de bugs encontrados nos testes", "Re-teste das correções"],
      },
      {
        id: "5.6",
        title: "Validação Final do Sistema",
        tasks: ["Últimos testes após correções", "Ambiente de homologação"],
      },
    ],
  },
  {
    id: "6.0",
    title: "Implantação (Deploy)",
    iconKey: "cloud-upload",
    color: "sky",
    packages: [
      {
        id: "6.1",
        title: "Preparação da Infraestrutura",
        tasks: ["Servidores e hospedagem", "Domínio e certificados SSL"],
      },
      {
        id: "6.2",
        title: "Configuração do Ambiente de Produção",
        tasks: ["Variáveis de ambiente", "Backups automáticos", "Monitoramento"],
      },
      {
        id: "6.3",
        title: "Migração de Dados",
        tasks: ["Digitalização do acervo físico", "Importação de cadastros legados"],
      },
      {
        id: "6.4",
        title: "Implantação Piloto na Clínica Parceira",
        tasks: ["Go-live assistido", "Operação paralela controlada"],
      },
      {
        id: "6.5",
        title: "Monitoramento Inicial do Sistema",
        tasks: ["Acompanhamento de logs e erros", "Métricas de uso e performance"],
      },
    ],
  },
  {
    id: "7.0",
    title: "Treinamento do Projeto",
    iconKey: "graduation-cap",
    color: "amber",
    packages: [
      {
        id: "7.1",
        title: "Elaboração de Materiais de Treinamento",
        tasks: ["Manuais e vídeos tutoriais", "FAQ e base de conhecimento"],
      },
      {
        id: "7.2",
        title: "Treinamento da Equipe Clínica",
        tasks: ["Workshops presenciais", "Sessões por perfil de usuário"],
      },
      {
        id: "7.3",
        title: "Suporte Assistido Inicial",
        tasks: ["Plantão on-site na primeira semana", "Canal direto de dúvidas"],
      },
      {
        id: "7.4",
        title: "Coleta de Feedback dos Usuários",
        tasks: ["Pesquisas de satisfação", "Registro de melhorias futuras"],
      },
    ],
  },
  {
    id: "8.0",
    title: "Encerramento",
    iconKey: "lock",
    color: "rose",
    packages: [
      {
        id: "8.1",
        title: "Validação Final com o Cliente",
        tasks: ["Checklist de aceite", "Assinatura do termo de aceite"],
      },
      {
        id: "8.2",
        title: "Entrega Oficial do Sistema",
        tasks: ["Transferência de credenciais", "Handover para operação"],
      },
      {
        id: "8.3",
        title: "Documentação Final",
        tasks: ["Documentação técnica", "Lições aprendidas"],
      },
      {
        id: "8.4",
        title: "Encerramento Administrativo",
        tasks: ["Encerramento de contratos", "Liberação da equipe", "Arquivamento do projeto"],
      },
    ],
  },
];

// ─────────────────────────────────────────────────────────────
// PERT — Atividades, dependências e durações (dias úteis)
// te = (o + 4m + p) / 6   |   σ² = ((p − o) / 6)²
// ─────────────────────────────────────────────────────────────

export type PertActivity = {
  id: string;
  name: string;
  deps: string[];
  optimistic: number;
  mostLikely: number;
  pessimistic: number;
  expected: number;
  variance: number;
  es: number;
  ef: number;
  ls: number;
  lf: number;
  /** Folga total (FT) = LS − ES */
  slack: number;
  /** Folga livre (FL) = ES(sucessor imediato) − EF */
  freeFloat: number;
  critical: boolean;
};

export const pertActivities: PertActivity[] = [
  { id: "A", name: "Levantamento de Requisitos", deps: [], optimistic: 7, mostLikely: 10, pessimistic: 13, expected: 10, variance: 1.0, es: 0, ef: 10, ls: 0, lf: 10, slack: 0, freeFloat: 0, critical: true },
  { id: "B", name: "Prototipação UI/UX", deps: ["A"], optimistic: 7, mostLikely: 10, pessimistic: 13, expected: 10, variance: 1.0, es: 10, ef: 20, ls: 10, lf: 20, slack: 0, freeFloat: 0, critical: true },
  { id: "C", name: "Arquitetura do Sistema", deps: ["A"], optimistic: 4, mostLikely: 6, pessimistic: 8, expected: 6, variance: 0.44, es: 10, ef: 16, ls: 14, lf: 20, slack: 4, freeFloat: 4, critical: false },
  { id: "D", name: "Módulo de Agendamento", deps: ["B", "C"], optimistic: 11, mostLikely: 15, pessimistic: 19, expected: 15, variance: 1.78, es: 20, ef: 35, ls: 25, lf: 40, slack: 5, freeFloat: 0, critical: false },
  { id: "E", name: "Módulo Prontuário Eletrônico", deps: ["B", "C"], optimistic: 13, mostLikely: 18, pessimistic: 23, expected: 18, variance: 2.78, es: 20, ef: 38, ls: 20, lf: 38, slack: 0, freeFloat: 0, critical: true },
  { id: "F", name: "Módulo Financeiro", deps: ["D"], optimistic: 7, mostLikely: 10, pessimistic: 13, expected: 10, variance: 1.0, es: 35, ef: 45, ls: 40, lf: 50, slack: 5, freeFloat: 5, critical: false },
  { id: "G", name: "Painel Administrativo", deps: ["E"], optimistic: 9, mostLikely: 12, pessimistic: 15, expected: 12, variance: 1.0, es: 38, ef: 50, ls: 38, lf: 50, slack: 0, freeFloat: 0, critical: true },
  { id: "H", name: "Testes & QA", deps: ["F", "G"], optimistic: 11, mostLikely: 15, pessimistic: 19, expected: 15, variance: 1.78, es: 50, ef: 65, ls: 50, lf: 65, slack: 0, freeFloat: 0, critical: true },
  { id: "I", name: "Implantação Piloto", deps: ["H"], optimistic: 7, mostLikely: 10, pessimistic: 13, expected: 10, variance: 1.0, es: 65, ef: 75, ls: 65, lf: 75, slack: 0, freeFloat: 0, critical: true },
  { id: "J", name: "Treinamento da Equipe", deps: ["I"], optimistic: 5, mostLikely: 7, pessimistic: 9, expected: 7, variance: 0.44, es: 75, ef: 82, ls: 75, lf: 82, slack: 0, freeFloat: 0, critical: true },
  { id: "K", name: "Go-Live & Encerramento", deps: ["J"], optimistic: 2, mostLikely: 3, pessimistic: 4, expected: 3, variance: 0.11, es: 82, ef: 85, ls: 82, lf: 85, slack: 0, freeFloat: 0, critical: true },
];

export const pertSummary = {
  totalDuration: 85,
  criticalPath: ["A", "B", "E", "G", "H", "I", "J", "K"],
  // Soma das variâncias do caminho crítico
  pathVariance: 1.0 + 1.0 + 2.78 + 1.0 + 1.78 + 1.0 + 0.44 + 0.11,
  stdDeviation: 3.02,
};

// ─────────────────────────────────────────────────────────────
// Curva S — Valor Planejado (PV) vs Valor Agregado (EV) vs Custo Real (AC)
// Valores acumulados em R$ — Orçamento (BAC): R$ 48.000
// ─────────────────────────────────────────────────────────────

export const sCurveData = [
  { month: "Mar", label: "Início", pv: 0, ev: 0, ac: 0 },
  { month: "Abr", label: "Requisitos + Protótipo", pv: 6000, ev: 5400, ac: 5800 },
  { month: "Mai", label: "Módulo Agendamento", pv: 14500, ev: 13200, ac: 14000 },
  { month: "Jun", label: "Prontuário + Financeiro", pv: 25000, ev: 23600, ac: 24800 },
  { month: "Jul", label: "Testes & QA", pv: 34000, ev: 33100, ac: 34200 },
  { month: "Ago", label: "Implantação Piloto", pv: 41500, ev: 41000, ac: 41800 },
  { month: "Set", label: "Treinamento + Go-Live", pv: 48000, ev: 48000, ac: 47500 },
];

export const evmIndicators = {
  statusDate: "31 Jul 2025",
  bac: 48000,
  pv: 34000,
  ev: 33100,
  ac: 34200,
  spi: 0.97,
  cpi: 0.97,
  sv: -900,
  cv: -1100,
  eac: 49600,
};

export const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
