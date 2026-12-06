"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { sitePath } from "../lib/site";

const key = "nexustech-intro-seen";

export function Opening() {
  const layer = useRef<HTMLDivElement>(null);

  function dismiss() {
    layer.current?.setAttribute("hidden", "");
    try { sessionStorage.setItem(key, "1"); } catch { /* Storage can be blocked. */ }
  }

  useEffect(() => {
    try {
      if (sessionStorage.getItem(key)) layer.current?.setAttribute("hidden", "");
    } catch { /* The CSS exit still runs without storage. */ }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape" || (event.key === "Tab" && !layer.current?.hasAttribute("hidden"))) dismiss();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return <div ref={layer} className="opening" aria-hidden="true"
    onAnimationEnd={(event) => { if (event.target === layer.current) dismiss(); }}>
    <Image unoptimized src={sitePath("/media/nexus-mark.webp")} width={107} height={117} alt="" loading="eager" />
  </div>;
}

export function ScrollEffects() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const items = [...document.querySelectorAll<HTMLElement>("[data-enter]")];
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("entered");
        observer.unobserve(target);
      }
    }, { threshold: .12 });
    for (const item of items) {
      observer.observe(item);
    }
    return () => observer.disconnect();
  }, []);
  return null;
}
