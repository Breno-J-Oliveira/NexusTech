import { people, projects } from "./index";
import { github, linkedin } from "../lib/site";

type SocialLink = { label: "GitHub" | "LinkedIn"; href: string };
type Profile = {
  headline: string;
  bio: string;
  teamStory: string;
  portrait: { width: number; height: number };
  links: SocialLink[];
};

const profiles: Record<string, Profile> = {
  breno: {
    headline: "Desenvolvedor full stack",
    bio: "Breno é desenvolvedor full stack. Trabalha com React e TypeScript na interface e com Node.js e Python no back-end. Tem especial interesse por autenticação, testes automatizados e integração entre software e hardware.",
    teamStory: "No SENAI, participou da construção de um cruzamento com Arduino e desenvolveu o NexusAuth, serviço que permite usar a mesma conta em aplicações diferentes. No Nexly, trabalhou com a equipe desde os protótipos no Figma até a implementação. Também desenvolve o Zenith, projeto de produtividade que compartilha um back-end entre web, desktop e celular.",
    portrait: { width: 600, height: 800 },
    links: [{ label: "LinkedIn", href: linkedin }, { label: "GitHub", href: github }],
  },
  felipe: {
    headline: "Design de interfaces e desenvolvimento de sistemas",
    bio: "Felipe Bertaco Cruz estuda Desenvolvimento de Sistemas no SENAI A. Jacob Lafer e busca sua primeira oportunidade em tecnologia. Foi nos projetos do curso que ganhou prática em comunicar ideias, dividir tarefas e organizar entregas com os colegas.",
    teamStory: "No KEEPER, desenhou no Figma os protótipos das telas de portaria e a identidade visual do sistema. Seu trabalho ajudou a equipe a visualizar como o controle de acesso funcionaria antes de implementar as telas. No Nexly, integrou o grupo de desenvolvimento do sistema de gestão apresentado como TCC.",
    portrait: { width: 600, height: 800 },
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/felipe-bertaco-a2643b352/" },
      { label: "GitHub", href: "https://github.com/Bertaaco" },
    ],
  },
  gustavo: {
    headline: "Desenvolvimento web e prototipação",
    bio: "Gustavo estuda Análise e Desenvolvimento de Sistemas e busca sua primeira oportunidade em tecnologia. Seu interesse está no back-end das aplicações web. Estuda APIs REST com Node.js e Express, bancos de dados com MySQL e linguagens como Java e PHP.",
    teamStory: "Na NexusTech, conheceu esses sistemas também pelo lado de quem os utiliza. No KEEPER, criou protótipos e desenvolveu interfaces para a portaria. No Nexly, trabalhou no Figma e na implementação do sistema. Também participou do Bank 24 Horas, que simula operações bancárias e registra o histórico da conta.",
    portrait: { width: 510, height: 680 },
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/gustavo-barreto-913b40403/" },
      { label: "GitHub", href: "https://github.com/gustavohbarreto6-bit" },
    ],
  },
  jean: {
    headline: "Aprendiz na Volkswagen pelo SENAI",
    bio: "Jean estuda Desenvolvimento de Sistemas e é aprendiz na Volkswagen pelo SENAI. No portfólio da NexusTech, seu trabalho aparece no Semáforo Inteligente, projeto em que a turma usou Arduino para controlar um cruzamento em miniatura.",
    teamStory: "O primeiro circuito do grupo acendia três LEDs em sequência. Na versão final, o programa já precisava lidar com duas situações do trânsito: a chegada de um veículo ao sensor e o pedido de travessia de um pedestre pelo botão. Jean é um dos coautores desse trabalho de bancada.",
    portrait: { width: 400, height: 400 },
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/jean-ediler-silva-5843a1244/" }],
  },
  mariana: {
    headline: "Desenvolvimento de sistemas e análise de dados",
    bio: "Mariana estuda Desenvolvimento de Sistemas, tem interesse em análise de dados e busca um estágio em TI. Em seu perfil técnico, destaca Python e C#, além das tecnologias que usa como referência para a web, entre elas JavaScript, TypeScript e React.",
    teamStory: "Como Scrum Master no KEEPER, acompanhou as demandas da equipe e os testes do protótipo de portaria. No Bank 24 Horas e no Nexly, atuou no desenvolvimento. Os dois projetos lidam com registros do dia a dia: no primeiro, o saldo e o extrato de uma conta simulada, no segundo, a agenda, as vendas e o estoque de um pequeno negócio.",
    portrait: { width: 450, height: 600 },
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mariana-nascimento-954440352/" },
      { label: "GitHub", href: "https://github.com/Marinsc13" },
    ],
  },
  nicolas: {
    headline: "Scrum Master no TCC da equipe",
    bio: "Nicolas trabalhou em quatro projetos do acervo. Começou na bancada, como coautor do Semáforo Inteligente com Arduino. Depois participou do desenvolvimento do Bank 24 Horas, simulador em que cada operação altera o saldo e aparece no extrato.",
    teamStory: "No KEEPER, cuidou da padronização visual e preparou apresentações do sistema de controle de acesso. No Nexly, assumiu o papel de Scrum Master da equipe que apresentou o sistema de gestão para pequenos negócios como trabalho de conclusão de curso.",
    portrait: { width: 600, height: 800 },
    links: [],
  },
  vinicius: {
    headline: "Gestão de produto e desenvolvimento web",
    bio: "Vinícius estuda Análise e Desenvolvimento de Sistemas no SENAI. Usa Python para escrever scripts e automatizar rotinas, cria interfaces com HTML, CSS e JavaScript e pratica modelagem e consultas em MySQL. Busca oportunidades de estágio ou trainee.",
    teamStory: "Nos projetos da NexusTech, aproximou programação e planejamento. Foi Scrum Master no Bank 24 Horas e Product Owner no KEEPER, onde ajudou a definir as prioridades da portaria. Também foi Product Owner no Nexly: usou o método 5W2H para organizar o trabalho, acompanhou o cronograma e participou da apresentação final.",
    portrait: { width: 600, height: 800 },
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/vinicius-vila-nova/" },
      { label: "GitHub", href: "https://github.com/ViniVila" },
    ],
  },
};

export const members = people
  .filter((person) => person.kind === "participante")
  .map(({ id, name }) => ({
    id,
    name,
    ...profiles[id],
    projects: projects.filter((project) => project.credits.some((credit) => credit.personId === id)),
  }))
  .sort((left, right) => left.name.localeCompare(right.name, "pt-BR"));

export type Member = (typeof members)[number];

export const memberPath = (id: string) => `/equipe/${id}/`;
