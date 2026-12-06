import { projects } from "../../content";
import { Archive } from "../../components/archive";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("Projetos", "Explore os cinco trabalhos acadêmicos da NexusTech com estudos de caso, tecnologias, mídias e código.", "/projetos/");

export default function ProjectsPage() {
  return <div className="chapter-wrap archive-screen chapter">
    <header className="section-intro page-intro">
      <p className="eyebrow">Do TCC à primeira maquete</p><h1>Projetos</h1>
      <p className="lead">Cinco entregas acadêmicas, com demonstrações, documentação e código.</p>
    </header>
    <Archive projects={projects.map(({ slug, order, title, summary, category, date, stack, hero, theme }) =>
      ({ slug, order, title, summary, category, date, stack, hero, theme }))} />
  </div>;
}
