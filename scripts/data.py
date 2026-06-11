# Espelho dos dados em lib/data.ts — mantenha sincronizado ao alterar o projeto.

PROJECT = {
    "name": "Clínica Flow",
    "tagline": "Sistema Inteligente de Gestão de Clínicas",
    "code": "HUB-2025-001",
    "version": "1.0",
    "start": "01/04/2025",
    "end": "30/09/2025",
    "manager": "Lucas Mendes",
    "sponsor": "Hub do Cricaré",
    "client": "Clínica Saúde Plena (Projeto Piloto) — São Mateus, ES",
    "status": "Em Execução",
    "budget": 48000,
    "approved_at": "20/03/2025",
}

OBJECTIVES = [
    ("100%", "Eliminação de papel", "Eliminar integralmente o uso de fichas e prontuários físicos"),
    ("-30%", "Tempo de atendimento", "Reduzir o tempo médio de atendimento por paciente"),
    ("1", "Plataforma única", "Centralizar agendamentos, prontuários e financeiro"),
    ("LGPD", "Conformidade total", "Garantir conformidade no tratamento de dados de pacientes"),
]

SCOPE_IN = [
    "Agendamento digital de consultas",
    "Prontuário eletrônico do paciente",
    "Emissão de receitas e laudos digitais",
    "Controle financeiro básico",
    "Painel administrativo web",
    "Integração com planos de saúde",
]

SCOPE_OUT = [
    "Aplicativo mobile nativo",
    "Telemedicina / videoconsulta",
    "Módulo de farmácia ou estoque",
    "Suporte 24h pós-implantação",
]

MILESTONES = [
    (1, "Kickoff & Levantamento de Requisitos", "01–15 Abr 2025", "Lucas Mendes"),
    (2, "Protótipo de Interface (UI/UX)", "16–30 Abr 2025", "Designer / Dev"),
    (3, "Desenvolvimento — Módulo Agendamento", "01–31 Mai 2025", "Dev Backend"),
    (4, "Desenvolvimento — Prontuário & Financeiro", "01–30 Jun 2025", "Dev Full Stack"),
    (5, "Testes, QA e Ajustes", "01–31 Jul 2025", "QA / Dev"),
    (6, "Implantação Piloto (1 clínica)", "01–31 Ago 2025", "Lucas Mendes"),
    (7, "Treinamento da Equipe Clínica", "01–15 Set 2025", "Dev + Suporte"),
    (8, "Go-Live & Encerramento do Projeto", "30 Set 2025", "Lucas Mendes"),
]

BUDGET = [
    ("Desenvolvimento de Software", 24000, 50),
    ("Design UI/UX", 6000, 12.5),
    ("Infraestrutura & Hospedagem", 4800, 10),
    ("Testes & QA", 4800, 10),
    ("Treinamento & Implantação", 4800, 10),
    ("Reserva de Contingência", 3600, 7.5),
]

RISKS = [
    ("Resistência da equipe clínica ao sistema", "Alta", "Alto", "Treinamento intensivo e suporte on-site"),
    ("Atrasos no levantamento de requisitos", "Média", "Médio", "Reuniões semanais de alinhamento"),
    ("Problemas de integração de dados legados", "Média", "Alto", "Análise prévia de dados e migração faseada"),
    ("Estouro de orçamento", "Baixa", "Alto", "Reserva de 7,5% + controle semanal"),
]

TEAM = [
    ("Lucas Mendes", "Gerente de Projeto & Product Owner"),
    ("Ana Paula Costa", "Desenvolvedora Full Stack"),
    ("Rafael Torres", "Designer UI/UX"),
    ("Carla Souza", "QA & Testes"),
    ("Dr. Henrique Lima", "Representante da Clínica Parceira"),
]

# EAP simplificada: (fase_id, fase_titulo, pacote_id, pacote_titulo, tarefas)
EAP = [
    ("1.0", "Iniciação do Projeto", "1.1", "Identificar Stakeholders", ["Identificar a problemática", "Mapear partes interessadas", "Registrar expectativas"]),
    ("1.0", "Iniciação do Projeto", "1.2", "Definir Objetivos Estratégicos", ["O que se deseja alcançar", "Resultado final desejado", "Critérios de sucesso"]),
    ("1.0", "Iniciação do Projeto", "1.3", "Aprovar o Projeto", ["Elaborar Project Charter", "Assinatura do patrocinador", "Autorização formal"]),
    ("2.0", "Planejamento do Projeto", "2.1", "Levantamento de Requisitos", ["Requisitos funcionais", "Requisitos não funcionais", "Infraestrutura"]),
    ("2.0", "Planejamento do Projeto", "2.2", "Planejar Cronograma", ["Definição de etapas", "Planejamento design/dev", "Metas e prazos"]),
    ("2.0", "Planejamento do Projeto", "2.3", "Estimativa de Custos", ["Desenvolvimento", "Design/UX", "Reserva de urgência"]),
    ("2.0", "Planejamento do Projeto", "2.4", "Planejamento de Riscos", ["Identificar riscos", "Rotas alternativas", "Matriz prob. × impacto"]),
    ("2.0", "Planejamento do Projeto", "2.5", "Planejamento da Comunicação", ["Meios de comunicação", "Cadência de reuniões"]),
    ("3.0", "Design e Prototipação", "3.1", "UX Research", ["Necessidade do usuário", "Fluxo da clínica"]),
    ("3.0", "Design e Prototipação", "3.2", "Wireframes", ["Esqueleto das telas", "Responsividade", "Compatibilidade"]),
    ("3.0", "Design e Prototipação", "3.3", "Design Visual (UI)", ["Estética", "Tipografia", "Paleta de cores"]),
    ("3.0", "Design e Prototipação", "3.4", "Validação com Stakeholders", ["Protótipo", "Funcionalidades", "Aprovação"]),
    ("3.0", "Design e Prototipação", "3.5", "Ajustes do Protótipo", ["Feedback", "Modelo final"]),
    ("4.0", "Desenvolvimento", "4.2", "Módulo de Agendamento", ["Telas", "Back-end/Front-end", "Rotas e roles"]),
    ("4.0", "Desenvolvimento", "4.3", "Módulo Financeiro", ["Telas financeiras", "API banco", "Privilégios"]),
    ("4.0", "Desenvolvimento", "4.4", "Painel Administrativo", ["Telas admin", "Roles", "Privilégios"]),
    ("4.0", "Desenvolvimento", "4.5", "Segurança e LGPD", ["Criptografia", "Controle de acesso", "Auditoria"]),
    ("5.0", "Testes e Qualidade", "5.2", "Testes Funcionais", ["Teste de código", "Validação de funções"]),
    ("5.0", "Testes e Qualidade", "5.4", "Testes de Segurança", ["Rotas", "SQL Injection", "Simulação de ataques"]),
    ("6.0", "Implantação", "6.3", "Migração de Dados", ["Digitalização acervo", "Importação legados"]),
    ("6.0", "Implantação", "6.4", "Implantação Piloto", ["Go-live assistido", "Operação paralela"]),
    ("7.0", "Treinamento", "7.2", "Treinamento da Equipe", ["Workshops", "Sessões por perfil"]),
    ("8.0", "Encerramento", "8.1", "Validação Final", ["Checklist aceite", "Termo de aceite"]),
    ("8.0", "Encerramento", "8.3", "Documentação Final", ["Doc. técnica", "Lições aprendidas"]),
]

PERT = [
    ("A", "Levantamento de Requisitos", "", 7, 10, 13, 10, 0, 10, 0, 10, 0, 0, 1.0, True),
    ("B", "Prototipação UI/UX", "A", 7, 10, 13, 10, 10, 20, 10, 20, 0, 0, 1.0, True),
    ("C", "Arquitetura do Sistema", "A", 4, 6, 8, 6, 10, 16, 14, 20, 4, 4, 0.44, False),
    ("D", "Módulo de Agendamento", "B,C", 11, 15, 19, 15, 20, 35, 25, 40, 5, 0, 1.78, False),
    ("E", "Módulo Prontuário Eletrônico", "B,C", 13, 18, 23, 18, 20, 38, 20, 38, 0, 0, 2.78, True),
    ("F", "Módulo Financeiro", "D", 7, 10, 13, 10, 35, 45, 40, 50, 5, 5, 1.0, False),
    ("G", "Painel Administrativo", "E", 9, 12, 15, 12, 38, 50, 38, 50, 0, 0, 1.0, True),
    ("H", "Testes & QA", "F,G", 11, 15, 19, 15, 50, 65, 50, 65, 0, 0, 1.78, True),
    ("I", "Implantação Piloto", "H", 7, 10, 13, 10, 65, 75, 65, 75, 0, 0, 1.0, True),
    ("J", "Treinamento da Equipe", "I", 5, 7, 9, 7, 75, 82, 75, 82, 0, 0, 0.44, True),
    ("K", "Go-Live & Encerramento", "J", 2, 3, 4, 3, 82, 85, 82, 85, 0, 0, 0.11, True),
]

PERT_SUMMARY = {
    "duration": 85,
    "critical_path": "A → B → E → G → H → I → J → K",
    "sigma": 3.02,
}

SCURVE = [
    ("Mar/2025", "Início", 0, 0, 0),
    ("Abr/2025", "Requisitos + Protótipo", 6000, 5400, 5800),
    ("Mai/2025", "Módulo Agendamento", 14500, 13200, 14000),
    ("Jun/2025", "Prontuário + Financeiro", 25000, 23600, 24800),
    ("Jul/2025", "Testes & QA", 34000, 33100, 34200),
    ("Ago/2025", "Implantação Piloto", 41500, 41000, 41800),
    ("Set/2025", "Treinamento + Go-Live", 48000, 48000, 47500),
]

EVM = {
    "status_date": "31 Jul 2025",
    "bac": 48000,
    "pv": 34000,
    "ev": 33100,
    "ac": 34200,
    "spi": 0.97,
    "cpi": 0.97,
    "sv": -900,
    "cv": -1100,
    "eac": 49600,
}


def brl(value: float) -> str:
    return f"R$ {value:,.0f}".replace(",", ".")
