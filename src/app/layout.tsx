import "@fontsource-variable/geist";
import "@fontsource-variable/space-grotesk";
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
  return <html lang="pt-BR"><body>
    <a className="skip" href="#conteudo">Pular para o conteúdo</a>
    <header className="site-header"><div className="wrap header-row">
      <Brand /><Navigation /><a className="header-source" href={github}>GitHub <span aria-hidden="true">↗</span></a>
    </div></header>
    <main id="conteudo" tabIndex={-1}>{children}</main>
    <footer className="site-footer"><div className="wrap footer-grid">
      <div><Brand /><p>Iniciativa acadêmica do Técnico em Desenvolvimento de Sistemas do SENAI.</p></div>
      <nav aria-label="Rodapé"><a href={sitePath("/#projetos")}>Projetos</a><a href={sitePath("/#equipe")}>Equipe</a><a href={sitePath("/#sobre")}>Sobre</a></nav>
      <nav aria-label="Contato profissional"><a href={github}>GitHub de Breno ↗</a><a href={linkedin}>LinkedIn de Breno ↗</a></nav>
    </div></footer>
  </body></html>;
}
