"use client";

import { useRef, useSyncExternalStore, type CSSProperties } from "react";
import type { Project } from "../content/types";
import { projectPath, sitePath } from "../lib/site";
import { ProjectImage } from "./project-image";

type ScreenProject = Pick<Project, "slug" | "title" | "category" | "date" | "summary" | "theme" | "hero" | "repo">;
const selectionEvent = "nexustech:project";

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(selectionEvent, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(selectionEvent, callback);
  };
}

function selectedSlug() {
  return new URLSearchParams(window.location.search).get("projeto");
}

export function ProjectScreen({ projects }: { projects: readonly ScreenProject[] }) {
  const slug = useSyncExternalStore(subscribe, selectedSlug, () => null);
  const index = Math.max(0, projects.findIndex((item) => item.slug === slug));
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function select(position: number) {
    const target = projects[position];
    if (!target || position === index) return;
    const url = new URL(window.location.href);
    url.searchParams.set("projeto", target.slug);
    url.hash = "projetos";
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event(selectionEvent));
  }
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
            <button ref={(element) => { buttons.current[position] = element; }} type="button"
              onClick={() => select(position)} aria-pressed={position === index}
              onKeyDown={(event) => {
                const offsets: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
                const offset = offsets[event.key];
                const next = event.key === "Home" ? 0 : event.key === "End" ? projects.length - 1
                  : offset ? (position + offset + projects.length) % projects.length : null;
                if (next === null) return;
                event.preventDefault();
                select(next);
                buttons.current[next]?.focus({ preventScroll: true });
                buttons.current[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
              }}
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
