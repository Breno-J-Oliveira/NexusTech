import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { projects } from "../../../content";
import type { Media } from "../../../content/types";
import { pageMetadata, projectPath, sitePath } from "../../../lib/site";
import { members, memberPath } from "../../../content/members";
import { ProjectImage } from "../../../components/project-image";
import { CopyCaseLink } from "../../../components/case/copy-case-link";
import { CaseGallery } from "../../../components/case/CaseGallery";
import { CaseChapters, SignalDemo } from "../../../components/case/CaseChapters";
import styles from "../../../components/case/case.module.css";

type CasePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CasePageProps) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(project.title, project.summary, projectPath(project.slug), project.socialImage);
}

function CaseImage({ media, eager = false }: { media: Media; eager?: boolean }) {
  return (
    <figure className={styles.caseImage}>
      {/* Static export serves the optimized source directly. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={sitePath(media.src)}
        width={media.width}
        height={media.height}
        alt={media.alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
      <figcaption>{media.caption}</figcaption>
    </figure>
  );
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const index = projects.findIndex(item => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const newer = projects[index - 1];
  const older = projects[index + 1];

  const mediaWithPaths = (media: Media) => ({ ...media, src: sitePath(media.src) });

  return (
    <article className={styles.case} data-theme={project.slug} style={{ "--accent": project.theme.accent } as CSSProperties}>
      <div className="wrap">
        <nav aria-label="Caminho da página" className={styles.breadcrumb}>
          <ol>
            <li><a href={sitePath("/")}>Início</a></li>
            <li><a href={sitePath("/projetos/")}>Projetos</a></li>
            <li aria-current="page">{project.title}</li>
          </ol>
        </nav>
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>{project.headline}</p>
            <h1>{project.title}</h1>
            <p className={styles.summary}>{project.summary}</p>
            <p className={styles.context}>{project.context}{project.date && !project.context.includes(project.date.label) && ` · ${project.date.label}`}</p>
            <div className={styles.actions}>
              <a className="button" href={project.repo}>Ver código no GitHub <span aria-hidden="true">↗</span></a>
              <CopyCaseLink />
              {project.links?.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
            </div>
          </div>
          <div className={styles.heroMedia} data-paired={Boolean(project.secondary)}>
            <CaseImage media={project.hero} eager />
            {project.secondary && <CaseImage media={project.secondary} />}
          </div>
        </header>

        <nav className={styles.caseIndex} aria-label="Neste estudo de caso">
          <a href="#problema">Problema</a>
          {project.steps.length > 0 && <a href="#fluxo">Demonstração</a>}
          <a href="#tecnologia">Tecnologia</a>
          {project.gallery.length > 0 && <a href="#galeria">Galeria</a>}
          <a href="#equipe-projeto">Equipe</a>
        </nav>

        <div className="case-progress" aria-hidden="true" />
        <dl className="case-facts">
          <div><dt>Área</dt><dd>{project.category}</dd></div>
          <div><dt>Tecnologias</dt><dd><ul>{project.stack.map(item => <li key={item}>{item}</li>)}</ul></dd></div>
        </dl>

        <section className={styles.section} aria-labelledby="problema">
          <h2 id="problema">O problema</h2>
          <p className={styles.intro}>{project.problem}</p>
        </section>

        {project.steps.length > 0 && (
          <section className={styles.section} aria-labelledby="fluxo">
            <h2 id="fluxo">{project.flowTitle}</h2>
            <CaseChapters projectSlug={project.slug} steps={project.steps.map(step => ({
              ...step,
              media: step.media && mediaWithPaths(step.media),
            }))} />
            {project.slug === "arduino" && <SignalDemo />}
          </section>
        )}

        <section className={styles.section} aria-labelledby="tecnologia">
          <h2 id="tecnologia">Escolhas técnicas</h2>
          {project.slug === "nexly" && <figure className="arch">
            <ol className="flow-map" aria-label="Camadas do Nexly"><li>Interface · Next.js</li><li>API · NestJS</li><li>Prisma</li><li>PostgreSQL</li></ol>
            <figcaption>Diagrama conceitual das camadas. O Redis apoia cache e estados temporários.</figcaption>
          </figure>}
          <ul className={styles.stack} aria-label="Tecnologias">
            {project.stack.map(name => <li key={name}>{name}</li>)}
          </ul>
          {project.slug === "nexly" && (
            <figure className={styles.diagram}>
              <ol className={styles.diagramSteps} aria-label="Arquitetura do Nexly">
                <li><strong>Interface</strong>Next.js</li>
                <li><strong>API</strong>NestJS</li>
                <li><strong>Banco</strong>PostgreSQL</li>
              </ol>
              <figcaption>Mapa simplificado da arquitetura do Nexly.</figcaption>
            </figure>
          )}
          <dl className={styles.decisions}>
            {project.decisions.map(decision => (
              <div key={decision.title}>
                <dt>{decision.title}</dt>
                <dd>{decision.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        {project.gallery.length > 0 && (
          <section className={styles.section} aria-labelledby="galeria">
            <h2 id="galeria">Galeria do projeto</h2>
            <CaseGallery images={project.gallery.map(mediaWithPaths)} />
          </section>
        )}

        <section className={styles.section} aria-labelledby="equipe-projeto">
          <h2 id="equipe-projeto">Equipe do projeto</h2>
          <ul className={styles.memberLinks}>
            {members.filter((member) => member.projects.includes(project)).map((member) => (
              <li key={member.id}><a href={sitePath(memberPath(member.id))}>{member.name}</a></li>
            ))}
          </ul>
          <div className={styles.actions}>
            <a className="button" href={project.repo}>Ver código no GitHub <span aria-hidden="true">↗</span></a>
            <a href={sitePath("/#projetos")}>Ver todos os projetos</a>
          </div>
        </section>

        <nav className={styles.moreCases} aria-label="Navegar entre projetos">
          <header><h2>Explore outros projetos</h2><a href={sitePath("/projetos/")}>Ver o acervo <span aria-hidden="true">↗</span></a></header>
          <div className={styles.adjacent}>
            {[newer, older].flatMap((next) => next ? [next] : []).map((next) => (
              <a key={next.slug} href={sitePath(projectPath(next.slug))} style={{ "--next-accent": next.theme.accent } as CSSProperties}>
                <div><ProjectImage media={next.hero} decorative /></div>
                <span>{next.category}</span>
                <strong>{next.title}</strong>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </nav>
      </div>
    </article>
  );
}
