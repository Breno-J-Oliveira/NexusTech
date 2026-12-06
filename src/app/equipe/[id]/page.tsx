import { notFound } from "next/navigation";
import { MemberPortrait } from "../../../components/member-showcase";
import styles from "../../../components/member-showcase.module.css";
import { members, memberPath } from "../../../content/members";
import { pageMetadata, projectPath, sitePath } from "../../../lib/site";

type MemberPageProps = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return members.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: MemberPageProps) {
  const { id } = await params;
  const member = members.find((candidate) => candidate.id === id);
  if (!member) notFound();

  return pageMetadata(member.name, member.currentBio ?? member.description, memberPath(id));
}

export default async function MemberPage({ params }: MemberPageProps) {
  const { id } = await params;
  const member = members.find((candidate) => candidate.id === id);
  if (!member) notFound();

  return <div className={`wrap ${styles.directory}`}>
    <a className={styles.back} href={sitePath("/equipe/")}><span aria-hidden="true">←</span> Equipe</a>
    <article className={styles.profile} aria-labelledby="member-name">
      <MemberPortrait member={member} />
      <div>
        <header className={styles.profileCopy}>
          <h1 id="member-name">{member.name}</h1>
          <p className="lead">{member.currentBio ?? member.description}</p>
          {member.links.length > 0 && <ul className={styles.socials} role="list" aria-label={`Perfis de ${member.name}`}>
            {member.links.map(({ href, label }) => <li key={href}><a className="button" href={href}>{label}</a></li>)}
          </ul>}
        </header>
        <section className={styles.related} aria-labelledby="member-projects">
          <h2 id="member-projects">Projetos relacionados</h2>
          <ul className={styles.projectList} role="list">
            {member.projects.map((project) => <li key={project.slug}>
              <a href={sitePath(projectPath(project.slug))}>
                <span>{project.title}</span><span aria-hidden="true">↗</span>
              </a>
            </li>)}
          </ul>
        </section>
      </div>
    </article>
  </div>;
}
