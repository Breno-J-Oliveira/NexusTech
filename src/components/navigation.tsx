"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { sitePath } from "../lib/site";

const items = [
  { id: "projetos", label: "Projetos" },
  { id: "equipe", label: "Equipe" },
  { id: "sobre", label: "Sobre" },
];

export function Navigation() {
  const pathname = usePathname();
  const homePage = pathname === "/";
  const details = useRef<HTMLDetailsElement>(null);
  const opener = useRef<HTMLElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const sections = items.map(({ id }) => document.getElementById(id));
    let frame = 0;
    function update() {
      frame = 0;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${ratio})`;
      if (homePage) {
        const current = sections.findLast((section) => section && section.getBoundingClientRect().top < Math.max(140, window.innerHeight * .34));
        setActiveId(current?.id ?? "");
      }
    }
    function queue() { if (!frame) frame = requestAnimationFrame(update); }
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(frame);
    };
  }, [homePage]);

  const links = items.map(({ id, label }) => {
    const current = homePage ? activeId === id ? "location" : undefined : pathname?.split("/")[1] === id ? "page" : undefined;
    return <a key={id} href={homePage ? `#${id}` : sitePath(`/${id}/`)} aria-current={current} onClick={() => {
      if (!details.current?.open) return;
      details.current.open = false;
      if (homePage) {
        const section = document.getElementById(id);
        if (section) {
          section.tabIndex = -1;
          section.focus({ preventScroll: true });
        }
      }
    }}>{label}</a>;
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
    <span className="header-progress" aria-hidden="true" ref={progress} />
  </>;
}
