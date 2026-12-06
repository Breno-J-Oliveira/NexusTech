"use client";

import { useState, type CSSProperties } from "react";
import { projects } from "../content";
import { projectPath, sitePath } from "../lib/site";
import { ProjectImage } from "./project-image";

export function ProjectScreen() {
  const [index, select] = useState(0);
  const project = projects[index];
  const theme = { "--project-glow": project.theme.accent } as CSSProperties;
  return <section id="projetos" className="chapter project-chapter" aria-labelledby="projects-title" style={theme}>
    <div className="chapter-wrap project-frame">
      <header className="chapter-header">
        <div><p className="section-label"><span /> Acervo NexusTech</p><h2 id="projects-title">Projetos</h2></div>
        <a className="editorial-link" href={sitePath("/projetos/")}>Ver índice completo <span aria-hidden="true">↗</span></a>
      </header>
      <div className="project-console">
        <ol className="project-picker" aria-label="Selecionar projeto">
          {projects.map((item, position) => <li key={item.slug}>
            <button type="button" onClick={() => select(position)} aria-pressed={position === index}
              style={{ "--picker-glow": item.theme.accent } as CSSProperties}>
              <span>{String(position + 1).padStart(2, "0")}</span>
              <strong>{item.title}</strong><span aria-hidden="true">›</span>
            </button>
          </li>)}
        </ol>
        <article className="project-presentation" key={project.slug}>
          <div className="project-visual">
            <div className="project-image-frame" data-project={project.slug}>
              <ProjectImage media={project.hero} />
            </div>
          </div>
          <div className="project-caption">
            <div className="project-copy" aria-live="polite">
              <p className="section-label">{project.category}{project.date ? ` / ${project.date.label}` : ""}</p>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
            </div>
            <div className="project-actions">
              <a className="project-open" href={sitePath(projectPath(project.slug))}>Ver projeto <span aria-hidden="true">↗</span></a>
              <a className="editorial-link" href={project.repo}>Código <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </article>
      </div>
    </div>
    <noscript><div className="chapter-wrap project-fallback"><ul>{projects.map((item) =>
      <li key={item.slug}><a href={sitePath(projectPath(item.slug))}>{item.title}</a></li>)}</ul></div></noscript>
  </section>;
}
