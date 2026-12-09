import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("Como foi feito", "As escolhas de engenharia por trás do portfólio da NexusTech.", "/como-foi-feito/");

export default function MadeOfPage() {
  return <div className="chapter-wrap made">
    <header className="page-intro">
      <p className="eyebrow">Bastidores</p><h1>Como este portfólio foi feito</h1>
      <p className="lead">O site também é um trabalho de engenharia. Estas são as principais escolhas.</p>
    </header>
    <ul className="made-grid">
      <li><h2>Conteúdo em um só lugar</h2><p>Projetos, membros e galeria são registros em TypeScript, em src/content. Home, acervo, perfis e sitemap leem a mesma fonte.</p></li>
      <li><h2>Exportação estática</h2><p>O Next.js gera HTML, CSS, JavaScript e mídia prontos para o GitHub Pages, com o prefixo /NexusTech/.</p></li>
      <li><h2>Acesso e movimento</h2><p>A abertura pode ser pulada e respeita a preferência de movimento reduzido. Os cases continuam legíveis sem JavaScript.</p></li>
      <li><h2>Verificação</h2><p>Lint, checagem de tipos e testes de navegador com Playwright e axe acompanham o projeto. A publicação é acionada manualmente.</p></li>
      <li><h2>Tipografia</h2><p>Manrope servida localmente, sob licença OFL.</p></li>
    </ul>
    <p><a className="text-link" href="https://github.com/Breno-J-Oliveira/NexusTech">Ver o repositório <span aria-hidden="true">↗</span></a></p>
  </div>;
}
