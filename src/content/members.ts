import { people, projects } from "./index";
import { github, linkedin } from "../lib/site";

const portraits: Partial<Record<string, { width: number; height: number; position: string }>> = {
  breno: { width: 240, height: 234, position: "50% 35%" },
  gustavo: { width: 240, height: 238, position: "50% 35%" },
  jean: { width: 240, height: 216, position: "50% 38%" },
  nicolas: { width: 229, height: 305, position: "50% 32%" },
  vinicius: { width: 229, height: 305, position: "50% 32%" },
};

type SocialLink = { label: "GitHub" | "LinkedIn"; href: string };
export const memberLinks: Readonly<Partial<Record<string, readonly SocialLink[]>>> = {
  breno: [{ label: "GitHub", href: github }, { label: "LinkedIn", href: linkedin }],
};

// Add professional updates here once confirmed by each participant.
const currentBios: Partial<Record<string, string>> = {};

export const members = people
  .filter((person) => person.kind === "participante")
  .map(({ id, name, initials, founder }) => ({
    id,
    name,
    initials,
    portrait: portraits[id],
    currentBio: currentBios[id],
    description: founder
      ? "Breno criou a NexusTech para os trabalhos em equipe do curso Técnico em Desenvolvimento de Sistemas do SENAI."
      : `${name} participou dos projetos do curso Técnico em Desenvolvimento de Sistemas reunidos neste acervo.`,
    projects: projects.filter((project) => project.credits.some((credit) => credit.personId === id)),
    links: memberLinks[id] ?? [],
  }))
  .sort((left, right) => left.name.localeCompare(right.name, "pt-BR"));

export type Member = (typeof members)[number];

export const memberPath = (id: string) => `/equipe/${id}/`;
