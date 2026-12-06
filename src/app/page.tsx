import Image from "next/image";
import { projects } from "../content";
import { TeamScreen } from "../components/team-screen";
import { AboutScreen } from "../components/about-screen";
import { Opening } from "../components/home-motion";
import { ProjectScreen } from "../components/project-screen";
import { introBootScript } from "../lib/intro";
import { pageMetadata, sitePath } from "../lib/site";

export const metadata = pageMetadata("Portfólio de projetos", "Projetos e equipe da NexusTech. Conheça os trabalhos desenvolvidos no SENAI, da primeira maquete com Arduino ao Nexly.", "/");

const lights = Array.from({ length: 34 }, (_, index) => ({
  x: (index * 47 + 8) % 100,
  y: (index * 73 + 23) % 100,
  delay: (index % 8) * -.63,
  brightness: index % 5 === 0 ? .8 : .28,
}));

export default function Home() {
  return <div className="nexus-home" id="inicio">
    <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
    <Opening />
    <section className="hero-chapter chapter" aria-labelledby="home-title">
      <div className="hero-atmosphere" aria-hidden="true">
        <span className="hero-beam beam-one" /><span className="hero-beam beam-two" />
        {lights.map(({ x, y, delay, brightness }) => <i key={x} style={{
          left: `${x}%`, top: `${y}%`, animationDelay: `${delay}s`, opacity: brightness,
        }} />)}
      </div>
      <div className="brand-lockup">
        <Image unoptimized src={sitePath("/media/nexus-mark.webp")} width={107} height={117} alt="" preload />
        <h1 id="home-title">NexusTech</h1>
      </div>
      <a className="scroll-cue" href="#projetos" aria-label="Descer até Projetos"><span aria-hidden="true">↓</span></a>
    </section>

    <ProjectScreen projects={projects.map(({ slug, title, category, date, summary, theme, hero, repo }) =>
      ({ slug, title, category, date, summary, theme, hero, repo }))} />
    <TeamScreen />
    <AboutScreen />
  </div>;
}
