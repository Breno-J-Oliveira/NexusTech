export type Media = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  source: string;
  kind: "captura" | "foto" | "protótipo" | "ilustração";
};

export type Person = {
  id: string;
  name: string;
  initials: string;
  kind: "participante" | "orientador";
  founder?: boolean;
  link?: string;
};

export type Project = {
  slug: string;
  order: number;
  title: string;
  category: string;
  headline: string;
  summary: string;
  context: string;
  date?: { label: string; precision: "ano" | "semestre" };
  theme: { bg: string; surface: string; accent: string };
  stack: readonly string[];
  repo: string;
  links?: readonly { label: string; href: string }[];
  socialImage?: string;
  hero: Media;
  secondary?: Media;
  gallery: readonly Media[];
  problem: string;
  flowTitle: string;
  steps: readonly { title: string; text: string; media?: Media }[];
  decisions: readonly { title: string; text: string }[];
  credits: readonly { personId: string; role: string; contribution: string }[];
};
