import "@fontsource-variable/manrope";
import { ReplayOpening } from "../components/home-motion";
import "./globals.css";
import "./nexus.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { Navigation } from "../components/navigation";
import { absoluteUrl, github, linkedin, sitePath } from "../lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl("/")),
  title: { default: "NexusTech", template: "%s | NexusTech" },
  icons: { icon: sitePath("/media/favicon.png") },
};

function Brand() {
  return <a className="brand" href={sitePath("/")} aria-label="NexusTech, início">
    <Image unoptimized src={sitePath("/media/nexus-mark.webp")} alt="" width={107} height={117} />
    <span>NexusTech</span>
  </a>;
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR" suppressHydrationWarning><body>
    <a className="skip" href="#conteudo">Pular para o conteúdo</a>
    <header className="site-header"><div className="wrap header-row">
      <Brand /><Navigation /><a className="header-source" href={`${github}/NexusTech`}>GitHub <span aria-hidden="true">↗</span></a>
    </div></header>
    <main id="conteudo" tabIndex={-1}>{children}</main>
    <footer className="site-footer">
      <div className="chapter-wrap footer-content">
        <div className="footer-identity">
          <Brand />
          <p>Portfólio de uma equipe do Técnico em Desenvolvimento de Sistemas do SENAI.</p>
        </div>
        <nav aria-label="Navegação do rodapé">
          <a href={sitePath("/#projetos")}>Projetos</a><a href={sitePath("/#equipe")}>Equipe</a><a href={sitePath("/#sobre")}>Sobre</a><a href={sitePath("/como-foi-feito/")}>Como foi feito</a>
        </nav>
        <nav aria-label="Links externos">
          <a href={`${github}/NexusTech`}>Repositório do site <span aria-hidden="true">↗</span></a>
          <a href={linkedin}>LinkedIn de Breno <span aria-hidden="true">↗</span></a>
        </nav>
        <div className="footer-end">
          <ReplayOpening />
          <a href={sitePath("/#inicio")}>Voltar ao início <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  </body></html>;
}
