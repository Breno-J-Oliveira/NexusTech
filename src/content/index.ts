import type { Media, Person, Project } from "./types";

const github = "https://github.com/Breno-J-Oliveira";
const archive = "NexusTech.zip · public/assets/images";

function media(filename: string, width: number, height: number, kind: Media["kind"], alt: string, caption: string): Media {
  return { src: `/media/${filename}.webp`, width, height, kind, alt, caption, source: `${archive}/${filename}.webp` };
}

function nexlyCapture(filename: string, original: string, height: number, alt: string, caption: string): Media {
  return {
    ...media(`nexly-${filename}`, 1400, height, "captura", alt, caption),
    source: `${github}/Nexly/blob/main/docs/Screenshots/nexly-${original}.png`,
  };
}

const dashboard = nexlyCapture("dashboard", "painel_geral", 642, "Painel do Nexly com indicadores da operação e atalhos para os módulos", "Painel geral do Nexly, captura com dados identificáveis ocultos.");
const agenda = nexlyCapture("agenda", "agenda", 644, "Agenda do Nexly com atendimentos distribuídos no calendário", "Agenda de atendimentos do Nexly, captura com dados identificáveis ocultos.");
const stock = nexlyCapture("estoque", "estoque", 641, "Tela do Nexly para acompanhar os níveis de estoque", "Visão de estoque registrada na documentação do Nexly.");
const pointOfSale = nexlyCapture("pdv", "pdv", 640, "Tela do ponto de venda do Nexly com seleção de produtos", "Ponto de venda registrado na documentação do Nexly.");
const products = nexlyCapture("produtos", "produtos", 638, "Tela do Nexly para consultar produtos cadastrados", "Catálogo de produtos registrado na documentação do Nexly.");
const gate = media("keeper-portaria", 1400, 788, "captura", "Interface de portaria do KEEPER com controles de identificação", "Visão da portaria no protótipo KEEPER, com dados identificáveis ocultos.");
const admin = media("keeper-admin", 1400, 788, "captura", "Painel administrativo do KEEPER com indicadores e menu de gestão", "Visão administrativa do protótipo KEEPER, com dados identificáveis ocultos.");
const auth = media("nexusauth-logo", 1400, 788, "ilustração", "Identidade gráfica do serviço NexusAuth", "Identidade visual do NexusAuth, arte do acervo do projeto.");
const wallet = media("bank-wallet", 1400, 641, "captura", "Carteira digital do simulador Bank 24 Horas", "Carteira do simulador Bank 24 Horas, com dados identificáveis e marcas de terceiros ocultos.");
const traffic = media("semaforo-prototipo", 623, 508, "foto", "Maquete de cruzamento com vias, semáforos e fiação", "Maquete física do Semáforo Inteligente, foto do acervo acadêmico com rostos ao fundo ocultos.");

export const people: Person[] = [
  { id: "breno", name: "Breno J. Oliveira", initials: "BO", kind: "participante", link: github },
  { id: "felipe", name: "Felipe Bertaco", initials: "FB", kind: "participante" },
  { id: "gustavo", name: "Gustavo Barreto", initials: "GB", kind: "participante" },
  { id: "jean", name: "Jean Ediler Silva", initials: "JE", kind: "participante" },
  { id: "mariana", name: "Mariana Nascimento", initials: "MN", kind: "participante" },
  { id: "nicolas", name: "Nicolas Tukaze", initials: "NT", kind: "participante" },
  { id: "vinicius", name: "Vinícius Vila", initials: "VV", kind: "participante" },
  { id: "diogo", name: "Diogo Nascimento", initials: "DN", kind: "orientador" },
  { id: "paulo", name: "Paulo Camargo", initials: "PC", kind: "orientador" },
  { id: "raul", name: "Raul Lopes", initials: "RL", kind: "orientador" },
];

const orientation = (personId: string) => ({ personId, role: "Orientador", contribution: "Orientação acadêmica." });
const authorship = (personId: string) => ({ personId, role: "Coautoria", contribution: "Participação creditada no relatório do projeto." });

export const projects: Project[] = [
  {
    slug: "nexly",
    socialImage: "/media/social-nexly.jpg",
    order: 1,
    title: "Nexly",
    category: "Gestão de negócios",
    headline: "Da agenda à baixa de estoque",
    summary: "Agenda, atendimento, estoque e vendas conectados no dia a dia de pequenos negócios.",
    context: "TCC do curso Técnico em Desenvolvimento de Sistemas do SENAI A. Jacob Lafer, aprovado em 2026. Desenvolvido pela equipe NexusTech.",
    date: { label: "2026", precision: "ano" },
    theme: { bg: "#080D1B", surface: "#111B34", accent: "#91A7FF" },
    stack: ["Next.js", "TypeScript", "NestJS", "Prisma", "PostgreSQL", "Redis"],
    repo: `${github}/Nexly`,
    links: [
      { label: "Documentação final (PDF)", href: `${github}/Nexly/blob/main/docs/documentacao/Nexly_Documentacao_Final.pdf` },
    ],
    hero: dashboard,
    secondary: agenda,
    gallery: [agenda, products, stock, pointOfSale],
    problem: "Quando a agenda, o atendimento e o estoque são registrados separadamente, a equipe precisa reconstruir o que aconteceu a cada serviço. O Nexly vincula os insumos ao serviço e usa a conclusão do atendimento para dar continuidade ao registro do consumo.",
    flowTitle: "Um atendimento na barbearia",
    steps: [
      { title: "Agendar", text: "Na barbearia fictícia, reserve um horário para um serviço que usa insumos cadastrados. Os dados do roteiro são demonstrativos.", media: agenda },
      { title: "Concluir atendimento", text: "Ao terminar o serviço, registre a conclusão. O Nexly cruza o atendimento com os insumos previstos." },
      { title: "Visualizar consumo", text: "Confira os insumos vinculados ao serviço e identifique itens que ainda aguardam baixa.", media: products },
      { title: "Conferir movimentação", text: "Verifique as saídas registradas no estoque e acompanhe pendências antes de reprocessá-las.", media: stock },
    ],
    decisions: [
      { title: "Interface → API → banco", text: "A interface Next.js apresenta a rotina, a API NestJS aplica as regras e o Prisma persiste os registros no PostgreSQL. Redis apoia cache e estados temporários." },
      { title: "Dados por empresa", text: "A API carrega o contexto da empresa para restringir as operações aos seus registros. As relações no banco preservam esse vínculo." },
      { title: "Reprocessamento de pendências", text: "Se uma baixa fica pendente, a rotina de reprocessamento obtém um bloqueio no atendimento e trabalha apenas os itens ainda pendentes. O teste da integração de estoque cobre esse cenário." },
    ],
    credits: [
      { personId: "breno", role: "Desenvolvimento e prototipação", contribution: "Implementação e prototipação no Figma." },
      { personId: "felipe", role: "Desenvolvimento", contribution: "Integrante da equipe de desenvolvimento do Nexly." },
      { personId: "gustavo", role: "Desenvolvimento e prototipação", contribution: "Desenvolvimento e prototipação da interface no Figma." },
      { personId: "mariana", role: "Desenvolvimento", contribution: "Integrante da equipe de desenvolvimento do Nexly." },
      { personId: "nicolas", role: "Scrum Master", contribution: "Atuou como Scrum Master no projeto de conclusão de curso." },
      { personId: "vinicius", role: "Product Owner", contribution: "Planejamento 5W2H, cronograma, organização, apresentação e relatórios." },
      orientation("raul"),
      orientation("paulo"),
    ],
  },
  {
    slug: "keeper",
    socialImage: "/media/social-keeper.jpg",
    order: 2,
    title: "KEEPER",
    category: "Controle de acesso",
    headline: "Da identificação ao registro de acesso",
    summary: "Protótipo de portaria para identificar pessoas e veículos e registrar autorizações.",
    context: "Situação de Aprendizagem Integradora de Desenvolvimento Mobile no SENAI A. Jacob Lafer, em 2026. O protótipo gerencia a autorização em software, sem acionamento físico de cancela.",
    date: { label: "2026", precision: "ano" },
    theme: { bg: "#07110E", surface: "#10221A", accent: "#82D9AE" },
    stack: ["Python", "Flet", "SQLite", "OpenCV", "Tesseract OCR"],
    repo: `${github}/KEEPER`,
    links: [{ label: "Documentação técnica (PDF)", href: `${github}/KEEPER/blob/main/docs/KEEPER_Documentacao.pdf` }],
    hero: gate,
    secondary: admin,
    gallery: [gate, admin],
    problem: "Na portaria, é preciso verificar quem chega, saber se a entrada pode ser autorizada e manter um registro consultável. O projeto organiza essas verificações para veículos e pedestres.",
    flowTitle: "Etapas de acesso",
    steps: [
      { title: "Identificar veículo", text: "A portaria tenta ler a placa por OCR. O operador pode informar a placa manualmente quando necessário.", media: gate },
      { title: "Ler QR", text: "No fluxo documentado, o QR identifica a pessoa. Quem chega a pé inicia pela identificação pessoal, sem etapa de placa." },
      { title: "Verificar identidade", text: "A documentação inclui conferência facial no fluxo do protótipo. Esta apresentação usa apenas texto e imagens estáticas." },
      { title: "Confirmar e registrar", text: "A portaria confirma a autorização e a administração consulta os registros de acesso.", media: admin },
    ],
    decisions: [
      { title: "Três visões", text: "A portaria verifica e registra, a pessoa usuária apresenta sua identificação e a administração gerencia cadastros e consulta o histórico." },
      { title: "Interface e persistência", text: "Python organiza as regras, Flet fornece as interfaces e SQLite mantém os cadastros e registros locais." },
      { title: "Leitura assistida", text: "OpenCV processa imagens e lê QR. Tesseract extrai texto para a conferência de placas." },
    ],
    credits: [
      { personId: "breno", role: "Desenvolvimento", contribution: "Desenvolvimento de backend e frontend." },
      { personId: "vinicius", role: "Product Owner", contribution: "Gestão de requisitos e priorização." },
      { personId: "gustavo", role: "Frontend e prototipação", contribution: "Desenvolvimento da interface e protótipos." },
      { personId: "mariana", role: "Scrum Master", contribution: "Gestão ágil, acompanhamento de demandas e testes." },
      { personId: "felipe", role: "Prototipação", contribution: "Interface e identidade visual no Figma." },
      { personId: "nicolas", role: "Desenvolvimento", contribution: "Apresentações e padronização visual." },
      orientation("raul"),
      orientation("paulo"),
    ],
  },
  {
    slug: "nexusauth",
    socialImage: "/media/social-nexusauth.jpg",
    order: 3,
    title: "NexusAuth",
    category: "Identidade e integração",
    headline: "Identidade compartilhada entre aplicações",
    summary: "Serviço de autenticação que reúne login, recuperação de acesso e sessões.",
    context: "Projeto técnico autoral de Breno J. Oliveira, incluído no acervo para mostrar a passagem de aplicações isoladas para serviços reutilizáveis.",
    theme: { bg: "#100B18", surface: "#1B1428", accent: "#C3A6FF" },
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "Redis"],
    repo: `${github}/NexusAuth`,
    links: [{ label: "Documentação da API", href: `${github}/NexusAuth/blob/main/docs/DOCUMENTATION.md` }],
    hero: auth,
    gallery: [auth],
    problem: "Repetir cadastro, login e gerenciamento de sessão em cada aplicação aumenta a quantidade de regras que precisam ser mantidas. O NexusAuth concentra essas responsabilidades em um serviço que outros produtos integram.",
    flowTitle: "Uma jornada de login",
    steps: [
      { title: "Aplicação", text: "O produto oferece o fluxo de entrada e delega a autenticação ao serviço de identidade." },
      { title: "Serviço de autenticação", text: "O NexusAuth verifica o método de entrada, solicita o segundo fator quando aplicável e emite o resultado para a aplicação." },
      { title: "Armazenamento", text: "PostgreSQL registra usuários e sessões. Redis apoia controles e estados temporários." },
    ],
    decisions: [
      { title: "Métodos de entrada", text: "O README documenta e-mail e senha, OAuth com Google ou GitHub, link de acesso por e-mail e segundo fator por código temporário." },
      { title: "Contrato e testes", text: "A API usa NestJS e TypeScript, com documentação Swagger e testes de autenticação, integração e segundo fator no repositório. Prisma faz o acesso aos dados no PostgreSQL." },
    ],
    credits: [{ personId: "breno", role: "Desenvolvimento autoral", contribution: "Implementação e documentação do serviço de identidade." }],
  },
  {
    slug: "bank24horas",
    socialImage: "/media/social-bank24horas.jpg",
    order: 4,
    title: "Bank 24 Horas",
    category: "Simulação bancária",
    headline: "Carteira e transações em um simulador bancário",
    summary: "Carteira digital com saldo, operações simuladas e extrato exportável em PDF.",
    context: "Projeto acadêmico de desenvolvimento web no SENAI, com dados e valores simulados.",
    theme: { bg: "#151009", surface: "#231A0E", accent: "#F0BF70" },
    stack: ["JavaScript", "PHP", "MySQL", "jsPDF"],
    repo: `${github}/Bank24Horas`,
    hero: wallet,
    gallery: [wallet],
    problem: "A equipe precisava reunir carteira, operações e histórico em um exercício full stack. Cada mudança de saldo precisava chegar à interface e aparecer no extrato correspondente.",
    flowTitle: "Da carteira ao extrato",
    steps: [
      { title: "Carteira", text: "A interface apresenta os cartões simulados e os saldos associados.", media: wallet },
      { title: "Operação", text: "Depósito, saque e transferência alteram valores fictícios e registram o movimento." },
      { title: "Extrato", text: "O histórico reúne as operações do simulador e pode ser exportado em PDF." },
    ],
    decisions: [
      { title: "Interface, servidor e banco", text: "JavaScript atualiza a interface, PHP processa as operações por meio de PDO e MySQL armazena saldos e histórico." },
      { title: "Saldo e histórico na mesma transação", text: "Na rotina de depósito, o backend soma o valor ao saldo e registra o movimento antes de confirmar a transação no banco." },
      { title: "Planejamento visual", text: "O material do projeto descreve a prototipação de interface no Figma." },
    ],
    credits: [
      { personId: "breno", role: "Product Owner", contribution: "Papel creditado na equipe do projeto." },
      { personId: "gustavo", role: "Desenvolvedor", contribution: "Desenvolvimento creditado na equipe." },
      { personId: "mariana", role: "Desenvolvedora", contribution: "Desenvolvimento creditado na equipe." },
      { personId: "nicolas", role: "Desenvolvedor", contribution: "Desenvolvimento creditado na equipe." },
      { personId: "vinicius", role: "Scrum Master", contribution: "Papel creditado na equipe do projeto." },
    ],
  },
  {
    slug: "arduino",
    socialImage: "/media/social-arduino.jpg",
    order: 5,
    title: "Arduino · Semáforo Inteligente",
    category: "Eletrônica e prototipagem",
    headline: "De três LEDs a um cruzamento inteligente",
    summary: "Protótipos com Arduino que evoluíram até uma maquete de cruzamento com travessia.",
    context: "Primeiro trabalho da trajetória, documentado em 2025 no curso Técnico em Desenvolvimento de Sistemas.",
    date: { label: "2025", precision: "ano" },
    theme: { bg: "#101113", surface: "#1B1D21", accent: "#C8CED7" },
    stack: ["Arduino", "Programação embarcada", "Eletrônica"],
    repo: `${github}/_projetos-arduino`,
    hero: traffic,
    gallery: [traffic],
    problem: "O grupo começou controlando três LEDs e ampliou o desafio até coordenar o trânsito de uma maquete. A lógica passou a considerar pedidos de travessia e sinais para mais de uma via.",
    flowTitle: "Quatro versões no laboratório",
    steps: [
      { title: "Ciclo de LEDs", text: "A primeira montagem alterna verde, amarelo e vermelho por temporização." },
      { title: "Botão de pedestres", text: "O segundo protótipo acrescenta um pedido de travessia à lógica de controle." },
      { title: "Sensor infravermelho", text: "A etapa seguinte testa detecção de veículos por sensor infravermelho." },
      { title: "Maquete do cruzamento", text: "O protótipo final reúne sinais e travessia no cenário físico para testar a coordenação.", media: traffic },
    ],
    decisions: [
      { title: "Montagem em etapas", text: "Testar LEDs, botão e sensor separadamente ajuda a identificar problemas de conexão antes de montar a maquete." },
      { title: "Estados rotulados", text: "A lógica de controle distingue quais vias estão liberadas e quando a travessia pode ocorrer. A demonstração no site é uma representação didática." },
    ],
    credits: [
      authorship("breno"),
      authorship("gustavo"),
      authorship("jean"),
      authorship("nicolas"),
      authorship("vinicius"),
      orientation("diogo"),
      orientation("raul"),
    ],
  },
];
