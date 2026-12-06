import { themeStyle } from "../lib/theme";
import { people, projects } from "../content";
import { ProjectImage } from "../components/project-image";
import { ProjectRail } from "../components/project-rail";
import { pageMetadata, projectPath, sitePath } from "../lib/site";

export const metadata = pageMetadata("Acervo acadêmico do SENAI", "Cinco projetos da NexusTech, da maquete de semáforo ao Nexly, TCC de Desenvolvimento de Sistemas no SENAI.", "/");

export default function Home() {
  const featured = projects[0];
  return <>
    <section className="wrap home-hero" aria-labelledby="home-title">
      <div className="home-lead">
        <p className="eyebrow"><span /> Acervo acadêmico</p>
        <h1 id="home-title">Projetos que construímos em equipe no SENAI</h1>
        <p className="lead">Da primeira maquete ao TCC, cinco trabalhos do Técnico em Desenvolvimento de Sistemas.</p>
        <div className="actions">
          <a className="button primary" href={sitePath(projectPath(featured.slug))}>Ver o Nexly <span aria-hidden="true">↗</span></a>
          <a className="button" href={sitePath("/projetos/")}>Explorar os projetos</a>
        </div>
      </div>
      <ProjectRail projects={projects} />
    </section>

    <section className="feature-band" data-theme={featured.slug} style={themeStyle(featured.theme)} aria-labelledby="featured">
      <div className="wrap feature-grid">
        <div>
          <p className="eyebrow">TCC do SENAI · {featured.date?.label ?? "2026"}</p>
          <h2 id="featured">Da agenda à baixa de estoque</h2>
          <p>O Nexly reúne agenda, atendimento e estoque no mesmo fluxo. Ao concluir o atendimento, a equipe pode registrar o consumo de insumos e conferir a movimentação.</p>
          <a className="text-link" href={sitePath(projectPath(featured.slug))}>Ler o estudo de caso <span aria-hidden="true">↗</span></a>
        </div>
        <figure className="editorial-image">
          <ProjectImage media={featured.secondary ?? featured.hero} />
          <figcaption>{(featured.secondary ?? featured.hero).caption}</figcaption>
        </figure>
      </div>
    </section>

    <section id="cronologia" className="wrap section-block" aria-labelledby="timeline-title">
      <div className="section-intro"><p className="eyebrow">Do mais recente ao primeiro</p><h2 id="timeline-title">Linha do tempo</h2></div>
      <ol className="timeline">
        {projects.map((project, index) => <li key={project.slug} data-theme={project.slug} style={themeStyle(project.theme)}>
          <a href={sitePath(projectPath(project.slug))}>
            <span className="timeline-index">{String(index + 1).padStart(2, "0")}</span>
            <div className="timeline-title"><h3>{project.title}</h3><p>{project.category}{project.date ? ` · ${project.date.label}` : ""}</p></div>
            <div className="timeline-image"><ProjectImage media={project.hero} decorative /></div>
            <span className="link-arrow" aria-hidden="true">↗</span>
          </a>
        </li>)}
      </ol>
    </section>

    <section className="team-band" aria-labelledby="home-team"><div className="wrap team-teaser">
      <div><h2 id="home-team">Quem fez parte</h2>
        <p>Cada entrega reuniu pessoas com contribuições diferentes. Os créditos estão ligados aos projetos em que trabalharam.</p>
        <a className="button" href={sitePath("/equipe/")}>Conhecer a equipe <span aria-hidden="true">↗</span></a>
      </div>
      <ul aria-label="Iniciais de participantes" className="initial-list">
        {people.filter((person) => person.kind === "participante").map((person) =>
          <li key={person.id} title={person.name} aria-label={person.name}>{person.initials}</li>)}
      </ul>
    </div></section>
  </>;
}
