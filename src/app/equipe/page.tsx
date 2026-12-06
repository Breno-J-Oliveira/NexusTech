import { people, projects } from "../../content";
import { TeamDirectory } from "../../components/team-directory";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("Equipe", "Conheça os participantes, as contribuições por projeto e a orientação acadêmica documentada da NexusTech.", "/equipe/");

export default function TeamPage() {
  return <div className="wrap section-block page-content">
    <header className="section-intro page-intro"><p className="eyebrow">Pessoas e contribuições</p><h1>Equipe</h1>
      <p className="lead">Os créditos registram o que as fontes identificam em cada trabalho. Alguns materiais listam a equipe sem detalhar as funções individuais.</p>
    </header>
    <TeamDirectory people={people} projects={projects.map(({ slug, title, credits }) => ({ slug, title, credits }))} />
  </div>;
}
