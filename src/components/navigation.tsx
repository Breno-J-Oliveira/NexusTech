"use client";

import { usePathname } from "next/navigation";
import { useRef } from "react";
import { sitePath } from "../lib/site";

const items = [["/projetos/", "Projetos"], ["/equipe/", "Equipe"], ["/sobre/", "Sobre"]];

export function Navigation() {
  const pathname = usePathname();
  const details = useRef<HTMLDetailsElement>(null);
  const opener = useRef<HTMLElement>(null);
  const links = items.map(([href, label]) => {
    const active = pathname?.startsWith(href.slice(0, -1));
    return <a key={href} href={sitePath(href)} aria-current={active ? "page" : undefined}>{label}</a>;
  });

  return <>
    <nav aria-label="Navegação principal" className="desktop-nav">{links}</nav>
    <details className="mobile-nav" ref={details} onKeyDown={(event) => {
      if (event.key === "Escape" && details.current?.open) {
        details.current.open = false;
        opener.current?.focus();
      }
    }}>
      <summary ref={opener}>Menu</summary>
      <nav aria-label="Navegação principal">{links}</nav>
    </details>
  </>;
}
