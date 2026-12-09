import { AboutGallery } from "../../components/about-screen";
import { projects } from "../../content";
import { ProjectImage } from "../../components/project-image";
import { pageMetadata, projectPath, sitePath } from "../../lib/site";
import styles from "./about-page.module.css";

export const metadata = pageMetadata(
  "Sobre",
  "A trajetória da NexusTech no SENAI, da primeira maquete ao Nexly.",
  "/sobre/",
);

const moments = [
  {
    slug: "keeper",
    title: "Da bancada para a web",
    text: "Com o Bank 24 Horas, a equipe levou a experimentação para a web e simulou uma carteira, operações e extrato. O NexusAuth, trabalho autoral de Breno, entrou no acervo para mostrar como aplicações podem compartilhar identidade. No KEEPER, a equipe reuniu portaria, identificação e administração em um fluxo de acesso.",
  },
  {
    slug: "nexly",
    title: "Uma rotina conectada no TCC",
    text: "Para o Nexly, a equipe partiu de uma rotina concreta. Quando agenda, atendimentos e estoque ficam separados, conferir o consumo de cada serviço dá trabalho. O projeto conectou esses registros e foi aprovado como TCC do SENAI em 2026.",
  },
];

export default function AboutPage() {
  return (
    <article>
      <header className={styles.hero}>
        <div className={`chapter-wrap ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>Sobre a NexusTech</p>
            <h1>Da primeira maquete ao TCC.</h1>
            <p className={styles.lead}>
              A NexusTech surgiu como uma empresa fictícia nos
              trabalhos em equipe do curso Técnico em Desenvolvimento de Sistemas do SENAI.
            </p>
            <p>
              Nossa primeira pergunta foi como dar a vez ao pedestre em um cruzamento.
              Testamos o código com botões, sensores e LEDs numa maquete.
              Mais tarde, no Nexly, o desafio passou a ser acompanhar um
              atendimento da marcação de horário até a baixa no estoque.
            </p>
            <a className={styles.heroLink} href="#trajetoria">
              Ver a linha do tempo <span aria-hidden="true">↓</span>
            </a>
          </div>
          <AboutGallery eager />
        </div>
      </header>

      <div className={`chapter-wrap ${styles.body}`}>
        {moments.map((moment) => {
          const project = projects.find(({ slug }) => slug === moment.slug);
          if (!project) return null;

          return (
            <section className={styles.moment} key={moment.slug} aria-labelledby={`momento-${moment.slug}`}>
              <div className={styles.momentCopy}>
                <h2 id={`momento-${moment.slug}`}>{moment.title}</h2>
                <p>{moment.text}</p>
                <a href={sitePath(projectPath(project.slug))}>
                  Ver {project.title} <span aria-hidden="true">↗</span>
                </a>
              </div>
              <figure className={styles.momentImage}>
                <ProjectImage media={project.hero} />
                <figcaption>{project.hero.caption}</figcaption>
              </figure>
            </section>
          );
        })}

        <section className={styles.timeline} id="trajetoria" aria-labelledby="timeline-title">
          <header>
            <h2 id="timeline-title">Linha do tempo</h2>
            <p>Do Nexly ao primeiro trabalho de bancada.</p>
          </header>
          <ol className={styles.timelineList}>
            {projects.map((project) => (
              <li key={project.slug}>
                <a href={sitePath(projectPath(project.slug))}>
                  <span className={styles.timelineNumber} aria-hidden="true">
                    {String(project.order).padStart(2, "0")}
                  </span>
                  <span className={styles.timelineCopy}>
                    <strong>{project.title}</strong>
                    <span>{project.category}</span>
                  </span>
                  {project.date && <span className={styles.timelineDate}>{project.date.label}</span>}
                  <span className={styles.timelineArrow} aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <nav className={styles.next} aria-label="Continue pelo acervo">
          <a href={sitePath("/equipe/")}>Conhecer a equipe <span aria-hidden="true">↗</span></a>
          <a href={sitePath("/projetos/")}>Abrir o arquivo de projetos <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </article>
  );
}
