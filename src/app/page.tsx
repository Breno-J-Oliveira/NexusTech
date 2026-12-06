import Image from "next/image";
import { projects } from "../content";
import { ProjectImage } from "../components/project-image";
import { MemberShowcase } from "../components/member-showcase";
import { Opening, ScrollEffects } from "../components/home-motion";
import { pageMetadata, projectPath, sitePath } from "../lib/site";

export const metadata = pageMetadata("Portfólio de projetos", "Projetos e equipe da NexusTech. Conheça os trabalhos desenvolvidos no SENAI, da primeira maquete com Arduino ao Nexly.", "/");

export default function Home() {
  const [featured, ...others] = projects;

  return <div className="nexus-home" id="inicio">
    <Opening />
    <ScrollEffects />
    <section className="brand-stage" aria-labelledby="home-title">
      <div className="stage-art" aria-hidden="true">
        <span className="stage-aura" />
        <span className="stage-orbit stage-orbit-wide" />
        <span className="stage-orbit stage-orbit-mid" />
        <span className="stage-orbit stage-orbit-tight" />
        <span className="stage-horizon" />
      </div>
      <div className="brand-stage-copy wrap">
        <div className="stage-mark"><Image unoptimized src={sitePath("/media/nexus-mark.webp")} width={107} height={117} alt="" loading="eager" /></div>
        <h1 id="home-title">NexusTech</h1>
        <p>Uma equipe do SENAI. Cinco projetos, da bancada ao TCC.</p>
        <a className="stage-cta" href="#projetos">Explorar projetos <span aria-hidden="true">↓</span></a>
      </div>
      <a className="stage-scroll" href="#projetos" aria-label="Rolar até Projetos"><span aria-hidden="true" /></a>
    </section>

    <section className="work-section wrap" id="projetos" aria-labelledby="work-title">
      <header className="showcase-heading" data-enter>
        <h2 id="work-title">Projetos</h2>
        <p>Construímos em equipe para entender como a tecnologia pode resolver problemas. Cada projeto levou essa ideia para um contexto diferente.</p>
      </header>
      <article className="lead-project" data-enter>
        <div className="lead-project-copy">
          <p className="work-kicker">TCC do SENAI · {featured.date?.label}</p>
          <h3>{featured.title}</h3>
          <p>Da agenda à baixa de estoque. Um sistema que conecta atendimento, insumos e vendas na rotina de pequenos negócios.</p>
          <div className="lead-project-links">
            <a className="stage-cta" href={sitePath(projectPath(featured.slug))}>Conhecer o Nexly <span aria-hidden="true">↗</span></a>
            <a className="work-link" href={featured.repo}>Código no GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="lead-project-art">
          <div className="project-window">
            <div className="window-bar" aria-hidden="true"><i /><i /><i /><span>Painel geral</span></div>
            <ProjectImage media={featured.hero} />
          </div>
          {featured.secondary && <div className="lead-project-inset"><ProjectImage media={featured.secondary} /></div>}
        </div>
      </article>

      <ul className="work-grid">
        {others.map(project => <li key={project.slug} className="work-item" data-enter data-project={project.slug}>
          <a className="work-card" href={sitePath(projectPath(project.slug))}>
            <div className="work-card-art"><ProjectImage media={project.hero} decorative /></div>
            <div className="work-card-copy">
              <p className="work-kicker">{project.category}</p>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <span className="work-arrow" aria-hidden="true">↗</span>
            </div>
          </a>
        </li>)}
      </ul>
    </section>

    <MemberShowcase />

    <section className="about-home" id="sobre" aria-labelledby="about-home-title">
      <div className="wrap about-home-grid">
        <div data-enter>
          <h2 id="about-home-title">Sobre a NexusTech</h2>
          <p>A NexusTech nasceu no curso Técnico em Desenvolvimento de Sistemas do SENAI. Criamos uma empresa fictícia para trabalhar em equipe e transformar problemas em projetos.</p>
          <p>Começamos testando sensores e sinais numa maquete. Depois vieram a carteira simulada, a identidade compartilhada, o controle de acesso e o Nexly, nosso TCC.</p>
          <a className="work-link" href={sitePath("/sobre/")}>Conhecer a história <span aria-hidden="true">↗</span></a>
        </div>
        <figure className="about-art" data-enter>
          <Image unoptimized src={sitePath("/media/nexus-mark.webp")} alt="" width={107} height={117} loading="lazy" />
          <figcaption>Monograma da NexusTech</figcaption>
        </figure>
      </div>
    </section>
  </div>;
}
