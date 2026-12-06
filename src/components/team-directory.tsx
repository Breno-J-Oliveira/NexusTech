"use client";

import { useState } from "react";
import type { Person, Project } from "../content/types";
import { projectPath, sitePath } from "../lib/site";

type CreditProject = Pick<Project, "slug" | "title" | "credits">;

export function TeamDirectory({ people, projects }: { people: readonly Person[]; projects: readonly CreditProject[] }) {
  const [filter, setFilter] = useState("");
  const selected = projects.filter((project) => !filter || project.slug === filter);
  const visiblePeople = people.filter((person) => person.founder && !filter || selected.some(
    (project) => project.credits.some((credit) => credit.personId === person.id),
  ));
  const participants = visiblePeople.filter((person) => person.kind === "participante");
  const advisors = visiblePeople.filter((person) => person.kind === "orientador");

  function list(entries: readonly Person[]) {
    return <ul className="person-grid">{entries.map((person) => {
      const contributions = selected.flatMap((project) => project.credits
        .filter((credit) => credit.personId === person.id).map((credit) => ({ ...credit, project })));
      return <li className="person-card" id={person.id} key={person.id}>
        <div className="person-top"><span className="initial" aria-hidden="true">{person.initials}</span>
          <div><h3>{person.name}</h3>{person.founder && <p>Criador da NexusTech</p>}</div>
        </div>
        {person.link && <a className="text-link" href={person.link}>Perfil profissional <span aria-hidden="true">↗</span></a>}
        {contributions.length > 0 && <details><summary>Ver contribuições ({contributions.length})</summary>
          <ul>{contributions.map(({ project, role, contribution }) => <li key={project.slug}>
            <a href={sitePath(projectPath(project.slug))}>{project.title}</a>
            <p><strong>{role}</strong> · {contribution}</p>
          </li>)}</ul>
        </details>}
      </li>;
    })}</ul>;
  }

  return <>
    <div className="team-filter"><label htmlFor="team-project">Filtrar por projeto</label>
      <select id="team-project" value={filter} onChange={(event) => setFilter(event.target.value)}>
        <option value="">Todos os projetos</option>
        {projects.map((project) => <option key={project.slug} value={project.slug}>{project.title}</option>)}
      </select>
      {filter && <button className="button" type="button" onClick={() => setFilter("")}>Limpar filtro</button>}
    </div>
    <noscript><style>{".team-filter{display:none}"}</style></noscript>
    <p className="sr-only" role="status">{visiblePeople.length} pessoas nos créditos</p>
    <section className="directory-section" aria-labelledby="participantes">
      <h2 id="participantes">Participantes</h2>
      {participants.length ? list(participants) : <p>Este projeto ainda não tem créditos individuais confirmados.</p>}
    </section>
    {advisors.length > 0 && <section className="directory-section" aria-labelledby="orientadores">
      <h2 id="orientadores">Orientação acadêmica</h2>{list(advisors)}
    </section>}
  </>;
}
