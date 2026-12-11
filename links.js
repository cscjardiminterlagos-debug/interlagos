const PORTAL_CONFIG = {
  escola: "Colégio Estadual Jardim Interlagos",
  subtitulo: "Central de Acesso Interno • NRE Cascavel / SEED-PR",
  avisoConta:
    "Para abrir as ferramentas internas sem erro de permissão, utilize um perfil do navegador conectado exclusivamente à sua conta institucional.",
  categorias: [
    { id: "todos", rotulo: "Todos os Acessos" },
    { id: "internas", rotulo: "Ferramentas do Colégio" },
    { id: "oficiais", rotulo: "Portais Oficiais SEED e MEC" }
  ],
  links: [
    {
      slug: "registros",
      titulo: "Registros Pedagógicos",
      descricao:
        "Consulta de estudantes por turma ou CGM, histórico de atendimentos pedagógicos, acompanhamento de movimentação e relatório individual.",
      url: "https://script.google.com/macros/s/AKfycbzYybPPKaegRkknYkr9d1QTrDQqrwmEnu5a3_fX2u8mGQOKtSpVTSsya_rTx57BM977/exec",
      categoria: "internas",
      badge: "Ferramenta Interna",
      publico: "Pedagogos, Direção e Secretaria",
      icone: "folder",
      ativo: true
    },
    {
      slug: "conselho",
      titulo: "Conselho de Classe",
      descricao:
        "Lançamento colegiado por turma, registro de habilidades e emissão padronizada de relatórios em PDF para arquivo escolar.",
      url: "https://script.google.com/a/macros/nrecascavel.com/s/AKfycbx7RPSaZQRlVAIlkrnkayc9BfydB6nX1RwrGHTv4Cmo5ZcUGeyo8uY5l8Ejup1b7766/exec",
      categoria: "internas",
      badge: "Ferramenta Interna",
      publico: "Docentes e Equipe Pedagógica",
      icone: "clipboard",
      ativo: true
    },
    {
      slug: "grade",
      titulo: "Grade Horária",
      descricao:
        "Consulta de horários de aulas por turma, turno e docente, organização de ensalamento e distribuição semanal.",
      url: "https://grade-horaria-vert.vercel.app/",
      categoria: "internas",
      badge: "Ferramenta Interna",
      publico: "Docentes, Pedagogos e Secretaria",
      icone: "clipboard",
      ativo: true
    },
    {
      slug: "eduanalytics",
      titulo: "EduAnalytics",
      descricao:
        "Painel analítico de frequência escolar, pendências documentais de matrícula e alertas de distorção idade-série.",
      url: "https://eduanalytics-seven.vercel.app/#painel",
      categoria: "internas",
      badge: "Ferramenta Interna",
      publico: "Secretaria e Gestão",
      icone: "chart",
      ativo: true
    },
    {
      slug: "bi",
      titulo: "Painel Power BI (Indicadores SEED)",
      descricao:
        "Relatório gerencial com indicadores oficiais de acompanhamento escolar e monitoramento de rede.",
      url: "https://app.powerbi.com/groups/me/apps/f3715900-27a9-4fa4-8abc-62f80b5c13a2/reports/7a6a70bc-28bc-4f1d-849a-8ce9857c2370/ReportSection5894a1419d674401e467?ctid=669bb212-e11d-492f-aca0-09df4fa225ad&experience=power-bi",
      categoria: "oficiais",
      badge: "Portal Oficial",
      publico: "Direção e Equipe Pedagógica",
      icone: "chart",
      ativo: true
    },
    {
      titulo: "SERE (Registro Escolar)",
      descricao:
        "Gestão de matrículas, enturmação, histórico escolar, documentação oficial e movimentação de estudantes.",
      url: "https://www.sere.pr.gov.br/sere/",
      categoria: "oficiais",
      badge: "Portal Oficial",
      publico: "Secretaria Escolar",
      icone: "database",
      ativo: true
    },
    {
      titulo: "Registro de Frequência SEED",
      descricao:
        "Acompanhamento oficial de frequência escolar integrado à base estadual via Central de Autenticação.",
      url: "https://registrofrequenciaseed.paas.pr.gov.br",
      categoria: "oficiais",
      badge: "Portal Oficial",
      publico: "Secretaria e Pedagogos",
      icone: "clipboard",
      ativo: true
    },
    {
      titulo: "Sistema Presença (MEC)",
      descricao:
        "Registro e acompanhamento nacional de frequência escolar para estudantes vinculados a programas sociais.",
      url: "https://presenca.mec.gov.br/seb/registra-frequencia-escola",
      categoria: "oficiais",
      badge: "Portal Oficial",
      publico: "Secretaria Escolar",
      icone: "book",
      ativo: true
    },
    {
      titulo: "GMSE (Merenda Escolar)",
      descricao:
        "Gestão da alimentação escolar, controle de estoque de gêneros alimentícios e prestação de contas.",
      url: "https://gmse.paas.pr.gov.br",
      categoria: "oficiais",
      badge: "Portal Oficial",
      publico: "Direção e Administrativo",
      icone: "folder",
      ativo: true
    },
    {
      titulo: "GPM (Patrimônio e Materiais)",
      descricao:
        "Controle patrimonial, inventário de bens móveis, transferências e baixas de equipamentos da unidade.",
      url: "https://www.gpm.pr.gov.br",
      categoria: "oficiais",
      badge: "Portal Oficial",
      publico: "Direção e Secretaria",
      icone: "database",
      ativo: true
    },
    {
      titulo: "RH-SEED",
      descricao:
        "Gestão de recursos humanos, suprimento, distribuição de aulas e consulta funcional da rede estadual.",
      url: "https://rhseed.pr.gov.br/rhseed",
      categoria: "oficiais",
      badge: "Portal Oficial",
      publico: "Direção e Secretaria",
      icone: "user",
      ativo: true
    },
    {
      titulo: "Exame Online SEED (Administrativo)",
      descricao:
        "Módulo administrativo de exames de equivalência, inscrições, agendamentos e lançamento de resultados.",
      url: "http://www.exames.adm.seed.pr.gov.br/exame-online-seed-adm",
      categoria: "oficiais",
      badge: "Portal Oficial",
      publico: "Secretaria Escolar",
      icone: "file",
      ativo: true
    },
    {
      titulo: "e-Protocolo Paraná",
      descricao:
        "Abertura, tramitação e despacho de processos administrativos digitais do Estado do Paraná.",
      url: "https://www.eprotocolo.pr.gov.br",
      categoria: "oficiais",
      badge: "Portal Oficial",
      publico: "Servidores e Secretaria",
      icone: "file",
      ativo: true
    },
    {
      titulo: "Educacenso (INEP)",
      descricao:
        "Declaração anual do Censo Escolar da Educação Básica, conferência de matrículas e situação final.",
      url: "https://educacenso.inep.gov.br/",
      categoria: "oficiais",
      badge: "Portal Oficial",
      publico: "Secretaria Escolar",
      icone: "globe",
      ativo: true
    },
    {
      titulo: "Quadro Trello: Links e Contatos",
      descricao:
        "Mural interno de apoio com contatos úteis, fluxos administrativos e referências rápidas da equipe.",
      url: "https://trello.com/b/YhJdhGkr/links-contatos-etc",
      categoria: "internas",
      badge: "Apoio Interno",
      publico: "Equipe Administrativa",
      icone: "folder",
      ativo: true
    }
  ]
};