import { themeStyle } from "../../lib/theme";
import { projects } from "../../content";
import { ProjectImage } from "../../components/project-image";
import { pageMetadata, projectPath, sitePath } from "../../lib/site";

export const metadata = pageMetadata("Projetos", "Explore os cinco trabalhos acadêmicos da NexusTech, com estudos de caso, tecnologias, mídias e código.", "/projetos/");

export default function ProjectsPage() {
  return <div className="chapter-wrap archive-screen chapter">
    <header className="section-intro page-intro"><p className="eyebrow">Do TCC à primeira maquete</p><h1>Projetos</h1><p className="lead">Cinco entregas acadêmicas com contextos, tecnologias e problemas diferentes.</p></header>
    <ol className="archive-list">
      {projects.map((project) => <li key={project.slug} data-theme={project.slug} style={themeStyle(project.theme)}>
        <a className="archive-item" href={sitePath(projectPath(project.slug))}>
          <div className="archive-image"><ProjectImage media={project.hero} decorative eager={project.order === 1} /></div>
          <div className="archive-copy">
            <p className="eyebrow">{project.category}{project.date ? ` · ${project.date.label}` : ""}</p>
            <h2>{project.title}</h2><p>{project.summary}</p>
            <p className="tech-inline">{project.stack.slice(0, 3).join(" · ")}</p>
            <span className="text-link">Abrir estudo de caso <span aria-hidden="true">↗</span></span>
          </div>
        </a>
      </li>)}
    </ol>
  </div>;
}
