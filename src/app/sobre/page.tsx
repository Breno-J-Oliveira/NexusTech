import { themeStyle } from "../../lib/theme";
import { projects } from "../../content";
import { ProjectImage } from "../../components/project-image";
import { pageMetadata, projectPath, sitePath } from "../../lib/site";

export const metadata = pageMetadata("Sobre", "A trajetória da NexusTech no SENAI, da experimentação com Arduino à integração de sistemas e ao TCC Nexly.", "/sobre/");

const moments = [
  { slug: "arduino", title: "Experimentar em bancada", text: "O semáforo começou com LEDs e evoluiu para um cruzamento em maquete. Botão e sensor deram ao grupo a oportunidade de testar como o código responde ao que acontece fora da tela." },
  { slug: "keeper", title: "Conectar interfaces e regras", text: "O Bank 24 Horas levou a equipe ao software web. Depois vieram a identidade compartilhada com NexusAuth e as três visões de um fluxo de acesso no KEEPER." },
  { slug: "nexly", title: "Integrar a rotina no TCC", text: "No Nexly, o grupo juntou agenda, atendimentos e movimentação de insumos. O trabalho encerrou a trajetória acadêmica registrada aqui com a aprovação do TCC em 2026." },
];

export default function AboutPage() {
  return <div className="wrap section-block page-content">
    <header className="section-intro page-intro"><p className="eyebrow">Origem e trajetória</p><h1>Sobre a NexusTech</h1>
      <p className="lead">Breno J. Oliveira criou a NexusTech como empresa fictícia para os trabalhos em equipe do curso Técnico em Desenvolvimento de Sistemas do SENAI.</p>
    </header>
    <div className="about-list">
      {moments.map((moment) => {
        const project = projects.find(({ slug }) => slug === moment.slug);
        if (!project) return null;
        return <section className="about-moment" key={moment.slug} data-theme={project.slug} style={themeStyle(project.theme)}>
          <div><h2>{moment.title}</h2><p>{moment.text}</p><a className="text-link" href={sitePath(projectPath(project.slug))}>Ver {project.title} <span aria-hidden="true">↗</span></a></div>
          <figure className="editorial-image"><ProjectImage media={project.hero} /><figcaption>{project.hero.caption}</figcaption></figure>
        </section>;
      })}
    </div>
    <div className="actions about-actions"><a className="button primary" href={sitePath("/#cronologia")}>Ver a linha do tempo</a>
      <a className="button" href={sitePath("/equipe/")}>Conhecer a equipe</a>
    </div>
  </div>;
}
