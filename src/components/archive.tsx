"use client";

import { useRef, useState } from "react";
import type { Project } from "../content/types";
import { projectPath, sitePath } from "../lib/site";
import { themeStyle } from "../lib/theme";
import { ProjectImage } from "./project-image";
import styles from "./archive.module.css";

type ArchiveProject = Pick<Project, "slug" | "order" | "title" | "summary" | "category" | "date" | "stack" | "hero" | "theme">;

const normalize = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function Archive({ projects }: { projects: readonly ArchiveProject[] }) {
  const [query, setQuery] = useState("");
  const [technology, setTechnology] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const technologies = [...new Set(projects.flatMap((project) => project.stack))].sort((a, b) => a.localeCompare(b, "pt-BR"));
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  const visible = projects.filter((project) => {
    const text = normalize([project.title, project.summary, project.category, ...project.stack].join(" "));
    return (!technology || project.stack.includes(technology)) && terms.every((term) => text.includes(term));
  });
  const filtered = terms.length > 0 || technology !== "";

  function reset() {
    setQuery("");
    setTechnology("");
    search.current?.focus();
  }

  return <>
    <form className={styles.controls} role="search" aria-label="Buscar no acervo" onSubmit={(event) => event.preventDefault()}>
      <div><label htmlFor="archive-query">Buscar projetos</label>
        <input ref={search} id="archive-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nome, tema ou tecnologia" />
      </div>
      <div><label htmlFor="archive-technology">Tecnologia</label>
        <select id="archive-technology" value={technology} onChange={(event) => setTechnology(event.target.value)}>
          <option value="">Todas as tecnologias</option>
          {technologies.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      {filtered && <button className={styles.clear} type="button" onClick={reset}>Limpar filtros</button>}
      <p role="status">{visible.length} {visible.length === 1 ? "projeto" : "projetos"}</p>
    </form>
    {visible.length === 0 && <p className={styles.empty}>Nenhum projeto combina com esses filtros.</p>}
    <ol className="archive-list">
      {visible.map((project) => <li key={project.slug} data-theme={project.slug} style={themeStyle(project.theme)}>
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
  </>;
}
