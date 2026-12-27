export const profile = {
  photo: '/img/welber.webp',
  name: 'Welber Caetano Santos',
  firstName: 'Welber Caetano',
  lastName: 'Santos',
  role: 'Desenvolvedor de Software Pleno',
  stack: ['.NET & C#', 'React & TypeScript'],
  lead: 'Cerca de 3 anos de experiência em .NET e C#, com front-end em React e TypeScript. Desenvolvo aplicações web, sistemas desktop, APIs REST e automações, além de integrações entre sistemas por APIs e arquivos.',
  email: 'welbercaetanos1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/welber-caetano/',
  linkedinLabel: 'linkedin.com/in/welber-caetano',
  github: 'https://github.com/WelberC1',
  githubLabel: 'github.com/WelberC1',
} as const;

export const heroFacts = [
  { value: '3 anos', label: 'de experiência' },
  { value: 'Pós-graduando', label: 'no IFSP' },
] as const;

export const about = {
  paragraphs: [
    'Desenvolvo sistemas de ponta a ponta: aplicações web em ASP.NET Core e Razor Pages, sistemas desktop em Windows Forms e Avalonia UI, APIs REST em .NET 8+ e automações de processos. No dia a dia trabalho com C#, Python, JavaScript, SQL e VBA, e nos projetos mais recentes o front-end é em React com TypeScript.',
    'Atuo no ciclo completo, do levantamento de requisitos e da modelagem de dados em SQL Server e PostgreSQL ao deploy automatizado por CI/CD no Azure DevOps, incluindo relatórios com KPIs para a gestão.',
    'Também integro sistemas: desenvolvo as nossas próprias APIs, consumo as de clientes, bancos, órgãos do governo e outros serviços, leio os arquivos que os clientes enviam e gero os arquivos no formato que cada um precisa (JSON, XML, TXT e Excel). Além disso, automatizo rotinas com Selenium, OCR (Azure Document Intelligence) e macros VBA.',
  ],
} as const;

export type CaseIcon = 'exchange' | 'portal' | 'laptop' | 'bank' | 'file' | 'ocr' | 'automation';

export const cases: { icon: CaseIcon; title: string; problem: string; solution: string; result: string; stack: string[] }[] = [
  {
    icon: 'exchange',
    title: 'Integração entre sistemas',
    problem:
      'A empresa troca dados o tempo todo com clientes, bancos, órgãos do governo e outros serviços, além dos próprios sistemas internos. Cada um tem a sua API, o seu arquivo e o seu formato.',
    solution:
      'Desenvolvo as nossas próprias APIs REST em .NET 8+, que fornecem dados aos sistemas internos e a clientes, e as integrações que consomem as APIs de clientes, bancos, órgãos do governo e outros serviços. Quando a troca é por arquivo, faço os dois lados: a leitura do que o cliente envia e a geração do que ele precisa receber, em JSON, XML, TXT ou Excel, inclusive em layouts de ERPs como SAP e Protheus.',
    result: 'Os dados entram e saem dos sistemas da empresa pelas integrações que desenvolvi, por API ou por arquivo.',
    stack: ['C#', '.NET 8+', 'APIs REST próprias', 'APIs de clientes', 'APIs bancárias', 'APIs governamentais', 'Leitura de arquivos', 'Geração de arquivos', 'JSON', 'XML', 'TXT', 'Excel', 'SAP', 'Protheus'],
  },
  {
    icon: 'portal',
    title: 'Portal do cliente e intranet',
    problem:
      'O portal que os clientes usam e a intranet da empresa já existiam, e recebem demanda nova o tempo todo: mais um relatório, mais uma métrica, mais um dashboard, mais uma tela de acompanhamento.',
    solution:
      'Entrego essas evoluções nos dois, com novos relatórios, indicadores, dashboards e telas de acompanhamento, junto das APIs REST em .NET 8+ que alimentam as telas e da manutenção do front em Razor Pages, JavaScript, HTML e CSS.',
    result: 'O portal cobre hoje mais relatórios e indicadores do que cobria antes.',
    stack: ['C#', '.NET 8+', 'ASP.NET Core', 'Razor Pages', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    icon: 'laptop',
    title: 'Aplicações desktop',
    problem:
      'Nem toda necessidade da operação cabe no navegador: parte do fluxo precisa de um programa rodando na máquina do usuário, e cada área pede uma coisa diferente.',
    solution:
      'Desenvolvo aplicações desktop em Windows Forms e Avalonia UI, como automações a programas que a equipe usa todo dia para acompanhar e gerenciar os processos de importação e exportação.',
    result: 'Cada área tem a ferramenta que precisa, rodando onde o trabalho acontece.',
    stack: ['C#', '.NET', 'Windows Forms', 'Avalonia UI', 'Selenium', 'Playwright', 'SQL Server'],
  },

  {
    icon: 'bank',
    title: 'Conciliação bancária',
    problem: 'A conferência dos lançamentos bancários era feita à mão.',
    solution:
      'Desenvolvi a integração com as APIs dos bancos que baixa os lançamentos e concilia com a base automaticamente.',
    result: 'Uma ferramenta desenvolvida para apoiar a rotina do setor financeiro da empresa, facilitando a conciliação das transações.',
    stack: ['C#', '.NET 8+', 'APIs bancárias', 'CNAB', 'SQL Server'],
  },

  {
    icon: 'ocr',
    title: 'Leitura de documentos com OCR',
    problem:
      'Informações operacionais chegavam dentro de PDFs e precisavam ser digitadas no sistema à mão, campo por campo.',
    solution:
      'Automatizei a leitura com OCR usando Azure Document Intelligence e outras ferramentas, que extrai os campos do documento e devolve os dados já estruturados para o sistema.',
    result: 'O conteúdo dos documentos entra no sistema sem digitação.',
    stack: ['Azure Document Intelligence', 'C#', '.NET 8+'],
  },
  {
    icon: 'automation',
    title: 'RPA e automação de processos',
    problem:
      'Rotinas operacionais e financeiras exigiam repetir as mesmas etapas em sistemas de terceiros, todos os dias.',
    solution:
      'Desenvolvi robôs em Selenium, com C# e Python, que executam essas etapas sozinhos, além de macros VBA para as rotinas que vivem dentro do Excel.',
    result: 'As rotinas repetitivas passaram a rodar sem operador.',
    stack: ['Selenium', 'C#', 'Python', 'VBA'],
  },
];

export type WorkIcon = 'web' | 'desktop' | 'automation' | 'exchange' | 'database' | 'pipeline';

export const workAreas: { icon: WorkIcon; title: string; text: string }[] = [
  {
    icon: 'web',
    title: 'Aplicações web',
    text: 'Sistemas web em ASP.NET Core e Razor Pages, e front-ends em React com TypeScript, com APIs REST em .NET 8+ por trás.',
  },
  {
    icon: 'desktop',
    title: 'Sistemas desktop',
    text: 'Aplicações em Windows Forms e Avalonia UI para a operação do dia a dia.',
  },
  {
    icon: 'automation',
    title: 'Automação de processos',
    text: 'Robôs em Selenium (C# e Python), OCR com Azure Document Intelligence e macros VBA.',
  },
  {
    icon: 'exchange',
    title: 'Integrações',
    text: 'APIs próprias, consumo de APIs de clientes, bancos, governo e outros serviços, e leitura e geração de arquivos.',
  },
  {
    icon: 'database',
    title: 'Dados e persistência',
    text: 'Modelagem e otimização da camada de dados em SQL Server e PostgreSQL com Entity Framework.',
  },
  {
    icon: 'pipeline',
    title: 'CI/CD e Azure',
    text: 'Pipelines no Azure DevOps automatizando build e deploy, com a infraestrutura hospedada em Azure.',
  },
];

export type ProjectStatus = 'desktop' | 'web';

export type Project = {
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  repo: string;
  repoLabel: string;
  secondaryRepo?: { url: string; label: string };
  site?: string;
  kind: ProjectStatus;
  art: 'mapa' | 'trilha';
  kindLabel: string;
};

export const featuredProjects: Project[] = [
  {
    name: 'Brasil Medido',
    tagline: 'Atlas dos indicadores oficiais do IBGE, por estado e por município',
    description:
      'Um mapa do Brasil com 16 indicadores oficiais do IBGE, todos por estado e seis deles em cada um dos 5.570 municípios. Cada estado é pintado em relação ao valor nacional, clicar nele abre os municípios, e uma cidade abre a ficha com o retrato do Censo 2022. Os dados vêm da API do SIDRA por um ETL em .NET que roda todo mês no GitHub Actions; o site é estático, sem servidor.',
    highlights: [
      'ETL em .NET 10 que baixa as tabelas do SIDRA, valida e grava os dados em JSON para o site',
      'Mapa em d3-geo com zoom do país para o estado e do estado para os municípios',
      'Busca por qualquer município, e o endereço da página guarda a visão atual para compartilhar',
      'GitHub Actions atualiza os dados todo mês e publica no GitHub Pages, com modo noturno e versão de celular',
    ],
    stack: ['C#', '.NET 10', 'React', 'TypeScript', 'Tailwind', 'd3-geo', 'GitHub Actions'],
    repo: 'https://github.com/WelberC1/BrasilMedido',
    repoLabel: 'BrasilMedido',
    site: 'https://welberc1.github.io/BrasilMedido/',
    kind: 'web',
    art: 'mapa',
    kindLabel: 'Site + ETL',
  },
  {
    name: 'Trilha da Multiplicação',
    tagline: 'Aplicação desktop gamificada para o ensino da multiplicação',
    description:
      'Aplicação desktop gamificada em Avalonia UI, nascida do meu Trabalho de Graduação sobre o uso das TICs no ensino da multiplicação para o Ensino Fundamental I, aprovado com nota máxima. O aluno avança por uma trilha de fases, ganha estrelas e pontos, disputa o ranking e desbloqueia conquistas. Por trás dela, uma API própria em ASP.NET Core guarda conta, progresso e ranking.',
    highlights: [
      'Trilha de 12 fases em Avalonia UI, com progressão sequencial, estrelas por fase e barra de progresso',
      'Interface ilustrada e animada para o público infantil, com avatares e telas de conta, ranking e conquistas',
      'Sistema de pontos que alimenta o ranking, e conquistas desbloqueadas conforme o aluno avança',
      'API em ASP.NET Core com EF Core e SQL Server por trás, cuidando de login, progresso e ranking',
    ],
    stack: ['C#', '.NET 10', 'Avalonia UI', 'ASP.NET Core', 'EF Core', 'SQL Server'],
    repo: 'https://github.com/WelberC1/TrilhaDaMultiplicacao.Desktop',
    repoLabel: 'TrilhaDaMultiplicacao.Desktop',
    secondaryRepo: {
      url: 'https://github.com/WelberC1/TrilhaDaMultiplicacaoAPI',
      label: 'TrilhaDaMultiplicacaoAPI',
    },
    kind: 'desktop',
    art: 'trilha',
    kindLabel: 'Desktop + API',
  },
];

export const otherRepos = [
  {
    name: 'ControleDeGastosAPI',
    description: 'API REST de controle de gastos em ASP.NET Core e Entity Framework.',
    language: 'C#',
    url: 'https://github.com/WelberC1/ControleDeGastosAPI',
  },
  {
    name: 'MinhaApiComSQLite',
    description: 'API de produtos com persistência em SQLite.',
    language: 'C#',
    url: 'https://github.com/WelberC1/MinhaApiComSQLite',
  },
] as const;

export type SkillIcon =
  | 'code'
  | 'frontend'
  | 'server'
  | 'database'
  | 'cloud'
  | 'desktop'
  | 'pipeline'
  | 'exchange'
  | 'ai'
  | 'globe';

export const skillGroups: { label: string; icon: SkillIcon; items: string[] }[] = [

  { label: 'Linguagens', icon: 'code', items: ['C#', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'VBA'] },
  {
    label: 'Front-end',
    icon: 'frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'],
  },
  {
    label: 'Back-end',
    icon: 'server',

    items: ['.NET 8+', 'ASP.NET Core', 'Entity Framework', 'APIs REST', 'Razor Pages', 'JWT'],
  },
  { label: 'Bancos de dados', icon: 'database', items: ['SQL Server', 'PostgreSQL', 'MySQL', 'T-SQL'] },
  { label: 'Cloud', icon: 'cloud', items: ['Azure App Service', 'Azure SQL', 'Azure DevOps Pipelines'] },
  { label: 'Desktop', icon: 'desktop', items: ['Windows Forms', 'Avalonia UI'] },
  { label: 'DevOps', icon: 'pipeline', items: ['Azure DevOps', 'CI/CD', 'Git'] },
  {
    label: 'Integrações',
    icon: 'exchange',
    items: [
      'APIs governamentais',
      'APIs bancárias',
      'Integração com SAP',
      'Integração com Protheus',
      'CNAB',
      'Azure Document Intelligence',
      'OCR',
      'Selenium',
    ],
  },
  {
    label: 'Ferramentas de IA',
    icon: 'ai',
    items: ['Claude Code', 'Codex', 'Replit', 'MCPs'],
  },
  { label: 'Idiomas', icon: 'globe', items: ['Português (nativo)', 'Inglês (avançado)', 'Espanhol (básico)'] },
];

export const experience = [
  {
    role: 'Desenvolvedor .NET Pleno',
    company: 'J. Moraes Solução em Logística Internacional',
    location: 'São Paulo, SP',
    period: '2024 até hoje',
    current: true,
    bullets: [
      'Desenvolvimento e manutenção de aplicações web em ASP.NET Core com Razor Pages e de APIs REST em .NET 8+ que servem dados aos sistemas internos e a clientes externos.',
      'Aplicações desktop em Windows Forms e Avalonia UI para a operação da empresa.',
      'Automação de processos com Selenium (C# e Python), OCR para extrair dados de PDFs e macros VBA em Excel.',
      'Integração com APIs de clientes, bancos, órgãos do governo e outros serviços para automação de processos operacionais e financeiros.',
      'Leitura e processamento de arquivos enviados por clientes.',
      'Conciliação bancária automatizada consumindo APIs de bancos, substituindo a conferência manual de lançamentos.',
      'Sistema que gera os arquivos em layout fechado (JSON, XML, TXT e Excel) usados pelos clientes para emitir nota fiscal em ERPs como SAP e Protheus.',
      'Relatórios com KPIs operacionais e financeiros usados como apoio à decisão pela gestão.',
      'Pipelines de CI/CD no Azure DevOps automatizando build e deploy, com infraestrutura em Azure.',
      'Modelagem e otimização da persistência em SQL Server e PostgreSQL com Entity Framework.',
    ],
  },
  {
    role: 'Desenvolvedor .NET Júnior',
    company: 'FATEC Guarulhos',
    location: 'Guarulhos, SP',
    period: '2022 a 2023',
    current: false,
    bullets: [
      'Liderança da equipe de desenvolvimento de uma aplicação desktop acadêmica em Windows Forms, definindo padrões de código, divisão de tarefas e prazos.',
      'Implementação da camada de persistência em MySQL, incluindo modelagem do banco e escrita das consultas.',
    ],
  },
] as const;

export const education = [
  {
    course: 'Pós-graduação Lato Sensu, Especialização em Computação Aplicada a Sistemas',
    school: 'Instituto Federal de Educação, Ciência e Tecnologia de São Paulo (IFSP)',
    logo: '/logos/ifsp.svg',
    period: '2026 até hoje',
    current: true,
    notes: [],
  },
  {
    course: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    school: 'FATEC Guarulhos',
    logo: '/logos/fatec.svg',
    period: '2021 a 2024',
    current: false,
    notes: [
      'TCC aprovado com nota máxima (10): aplicativo de apoio ao ensino de matemática para o Ensino Fundamental I.',
      'Monitor da disciplina de Programação em Microinformática.',
      'Instrutor de workshop de Robótica com Arduino.',
    ],
  },
] as const;

export const certifications = [
  { name: 'AWS Machine Learning Foundations', issuer: 'AWS Educate', year: '2023' },
  { name: 'Cybersecurity Essentials', issuer: 'Cisco', year: '2022' },
  { name: 'Introduction to Cybersecurity', issuer: 'Cisco', year: '2022' },
  { name: 'Instrutor de Oficina de Robótica', issuer: 'FATEC Guarulhos', year: '2023' },
] as const;

export const navSections = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'casos', label: 'Casos' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'skills', label: 'Tecnologias' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'formacao', label: 'Formação' },
  { id: 'contato', label: 'Contato' },
] as const;

export type FlowStep = { icon: CaseIcon | 'database' | 'api'; items: string[] };

// Caminho dos dados em cada caso, em linguagem de quem não programa. A ordem segue `cases`.
export const caseFlows: FlowStep[][] = [
  [
    { icon: 'bank', items: ['Clientes', 'Bancos', 'Governo', 'Outros serviços'] },
    { icon: 'exchange', items: ['APIs', 'Arquivos'] },
    { icon: 'api', items: ['Integrações que desenvolvo'] },
    { icon: 'laptop', items: ['Sistemas internos', 'Portal', 'Clientes'] },
  ],
  [
    { icon: 'database', items: ['Dados da empresa'] },
    { icon: 'api', items: ['Sistema que desenvolvo'] },
    { icon: 'portal', items: ['Portal do cliente', 'Intranet'] },
  ],
  [
    { icon: 'laptop', items: ['Equipe da empresa'] },
    { icon: 'automation', items: ['Programa no computador'] },
    { icon: 'database', items: ['Banco de dados'] },
  ],
  [
    { icon: 'bank', items: ['Lançamentos do banco'] },
    { icon: 'exchange', items: ['Conciliação automática'] },
    { icon: 'database', items: ['Base da empresa'] },
  ],
  [
    { icon: 'file', items: ['Documento em PDF'] },
    { icon: 'ocr', items: ['Leitura automática'] },
    { icon: 'database', items: ['Dados no sistema'] },
  ],
  [
    { icon: 'automation', items: ['Robô que desenvolvi'] },
    { icon: 'portal', items: ['Sistemas de terceiros'] },
  ],
];

// Painéis de "o que eu faço", na ordem das telas de src/components/Scenes.tsx. `say` é a frase em destaque.
export const stops: { title: string; text: string; items?: string[]; note?: string; say: string; link: { label: string; href: string }; more?: { label: string; href: string } }[] = [
  {
    title: 'Faço sistemas diferentes trabalharem juntos',
    text: 'Dados chegam e saem da empresa de muitos jeitos. Eu desenvolvo as duas pontas:',
    items: [
      'Nossas próprias APIs, usadas pelos sistemas internos e por clientes',
      'Conexão com APIs de clientes, bancos, governo e outros serviços',
      'Leitura dos arquivos que os clientes enviam',
      'Geração de arquivos no formato que cada cliente precisa',
    ],
    say: 'Cada sistema fala uma língua. Eu faço todos se entenderem.',
    link: { label: 'Ver este caso', href: '#caso-0' },
  },
  {
    title: 'Desenvolvo o portal do cliente e a intranet',
    text: 'No portal, o cliente acompanha os processos de importação e exportação dele. Na intranet, a equipe acompanha a operação. Nos dois eu entrego:',
    items: ['Telas de acompanhamento', 'Relatórios, indicadores e dashboards', 'As APIs em .NET que alimentam as telas'],
    note: 'Telas ilustrativas, sem dados da empresa.',
    say: 'Cuido da tela e de tudo que roda por trás dela.',
    link: { label: 'Ver este caso', href: '#caso-1' },
  },
  {
    title: 'Desenvolvi programas para o computador da equipe',
    text: 'Aplicações de gestão para comércio exterior, em Windows Forms e Avalonia UI:',
    items: ['Gerenciamento de processos de importação e exportação', 'Acompanhamento de cada etapa do processo, incluindo a DUIMP', 'Automações que rodam na máquina do usuário', 'Dados guardados em SQL Server'],
    note: 'Tela ilustrativa, sem dados da empresa.',
    say: 'A equipe usa esses programas todo dia.',
    link: { label: 'Ver este caso', href: '#caso-2' },
  },
  {
    title: 'Criei robôs que fazem o trabalho repetitivo',
    text: 'Tarefas que eram feitas à mão e agora rodam sozinhas:',
    items: [
      'Robôs em Selenium que operam sistemas de terceiros',
      'Leitura de PDFs com OCR: os campos entram no sistema sem digitação',
      'Macros VBA para as rotinas do Excel',
    ],
    say: 'Tarefa repetida? Deixa com o robô.',
    link: { label: 'Ver este caso', href: '#caso-5' },
  },
  {
    title: 'Automatizei a conciliação bancária',
    text: 'O financeiro conferia os lançamentos à mão. Desenvolvi a ferramenta que baixa os lançamentos pelas APIs dos bancos e compara com a base da empresa automaticamente.',
    say: 'Antes, isso tudo era conferido à mão.',
    link: { label: 'Ver este caso', href: '#caso-3' },
  },
  {
    title: 'O que mais faço no dia a dia',
    text: 'Programar, da API até a tela que o usuário usa:',
    items: [
      'APIs e sistemas em C# e .NET',
      'Telas web com Razor Pages e JavaScript, e aplicações desktop',
      'Integrações com outros sistemas e robôs de automação',
      'Banco de dados em SQL Server e PostgreSQL',
      'Publicação das versões com Azure DevOps',
    ],
    say: 'Escrevo o código e levo até a publicação.',
    link: { label: 'Ver a experiência', href: '#experiencia' },
  },
  {
    title: 'Brasil Medido',
    text: 'Projeto pessoal, no ar: um mapa do Brasil com 16 indicadores oficiais do IBGE. Clique num estado e veja os municípios.',
    say: 'Esse eu fiz por conta própria. Pode abrir!',
    link: { label: 'Abrir o site', href: 'https://welberc1.github.io/BrasilMedido/' },
    more: { label: 'Detalhes', href: '#projetos' },
  },
  {
    title: 'Trilha da Multiplicação',
    text: 'Aplicativo gamificado para ensinar multiplicação no Ensino Fundamental I. Nasceu do meu Trabalho de Graduação, aprovado com nota máxima.',
    say: 'Meu trabalho de graduação virou um jogo!',
    link: { label: 'Ver o projeto', href: '#projetos' },
    more: { label: 'Falar comigo', href: '#contato' },
  },
];

export const marquee = ['.NET', 'C#', 'React', 'TypeScript', 'SQL Server', 'PostgreSQL', 'Azure', 'Python', 'Selenium', 'Avalonia UI', 'JavaScript', 'Git'];
