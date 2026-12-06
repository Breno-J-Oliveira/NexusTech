"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { introSessionKey } from "../lib/intro";
import { sitePath } from "../lib/site";


const duration = 9600;
const replayEvent = "nexustech:replay";
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ease = (n: number) => { const t = clamp(n); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
type Grain = { x: number; y: number; angle: number; depth: number; phase: number; light: number };

function sampleLogo(image: HTMLImageElement) {
  const map = document.createElement("canvas");
  map.width = 100;
  map.height = 110;
  const context = map.getContext("2d", { willReadFrequently: true });
  if (!context) return [];
  context.drawImage(image, 0, 0, map.width, map.height);
  const { data } = context.getImageData(0, 0, map.width, map.height);
  const grains: Grain[] = [];
  let seed = 714127;
  const next = () => { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 4294967296; };
  for (let y = 0; y < map.height; y += 2) {
    for (let x = 0; x < map.width; x += 2) {
      const pixel = (y * map.width + x) * 4;
      if (data[pixel + 3] < 84 || data[pixel] < 68) continue;
      grains.push({ x: (x / map.width - .5) * .913, y: y / map.height - .5, angle: next() * Math.PI * 2,
        depth: .25 + next() * .9, phase: next(), light: .25 + data[pixel] / 340 });
    }
  }
  return grains;
}

export function Opening() {
  const [play, setPlay] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const mark = useRef<HTMLDivElement>(null);

  function finish() {
    setPlay(false);
    try { sessionStorage.setItem(introSessionKey, "1"); } catch { /* Optional session preference. */ }
  }

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const seen = () => {
      try { return Boolean(sessionStorage.getItem(introSessionKey)); } catch { return false; }
    };
    const initial = window.setTimeout(() => {
      const url = new URL(window.location.href);
      const requested = url.searchParams.has("abertura");
      if (requested) {
        url.searchParams.delete("abertura");
        window.history.replaceState(window.history.state, "", url);
      }
      if (!reduced.matches && (requested || (!url.hash && !seen()))) setPlay(true);
      else document.documentElement.removeAttribute("data-intro-pending");
    }, 0);
    const replay = () => {
      if (reduced.matches) return;
      window.scrollTo({ top: 0, behavior: "instant" });
      setPlay(true);
    };
    window.addEventListener(replayEvent, replay);
    return () => {
      window.clearTimeout(initial);
      window.removeEventListener(replayEvent, replay);
    };
  }, []);

  useEffect(() => {
    if (!play) return;
    document.documentElement.removeAttribute("data-intro-pending");
    const target = canvas.current;
    const context = target?.getContext("2d", { alpha: false });
    if (!target || !context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let width = 0;
    let height = 0;
    let grains: Grain[] = [];
    const start = performance.now();
    const source = new window.Image();
    source.onload = () => { grains = sampleLogo(source); };
    source.src = sitePath("/media/nexus-mark.webp");

    function size() {
      if (!target || !context) return;
      width = target.clientWidth;
      height = target.clientHeight;
      const density = Math.min(1.55, window.devicePixelRatio || 1);
      target.width = Math.round(width * density);
      target.height = Math.round(height * density);
      context.setTransform(density, 0, 0, density, 0, 0);
    }
    function draw(now: number) {
      if (!context || !target) return;
      const time = (now - start) / 1000;
      const t = clamp((now - start) / duration);
      if (progress.current) progress.current.style.transform = `scaleX(${t})`;
      context.fillStyle = "#000";
      context.fillRect(0, 0, width, height);
      const cx = width * .5;
      const cy = height * .485;
      const dim = Math.min(width, height);
      const markHeight = Math.min(dim * .48, 352);
      const atmosphere = ease((time - .35) / 2.8) * (1 - .45 * ease((time - 6) / 2));
      const glow = context.createRadialGradient(cx, cy, 0, cx, cy, dim * .63);
      glow.addColorStop(0, `rgba(125,130,146,${.25 * atmosphere})`);
      glow.addColorStop(.32, `rgba(56,59,69,${.21 * atmosphere})`);
      glow.addColorStop(1, "transparent");
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      const filament = ease((time - .35) / 1.7) * (1 - ease((time - 4.6) / 2.55));
      if (filament > 0) {
        context.lineWidth = .7;
        for (let line = 0; line < 16; line++) {
          const n = line / 15 - .5;
          const angle = n * .68 - .38;
          const span = width * (.49 + .1 * ease(time / 3));
          const offset = (n * dim * .43) * (1 - .64 * ease((time - 2) / 3));
          const beam = context.createLinearGradient(cx - span, cy, cx + span, cy);
          beam.addColorStop(0, "transparent");
          beam.addColorStop(.37, `rgba(177,184,204,${filament * .24})`);
          beam.addColorStop(.53, `rgba(226,230,249,${filament * .51})`);
          beam.addColorStop(1, "transparent");
          context.strokeStyle = beam;
          context.beginPath();
          for (let i = 0; i <= 40; i++) {
            const k = i / 20 - 1;
            const x = cx + k * span;
            const y = cy + k * dim * angle + offset + Math.sin(k * 4 + time * 1.1 + n * 4) * dim * .045 * (1 - Math.abs(k) * .5);
            if (i === 0) context.moveTo(x, y);
            else context.lineTo(x, y);
          }
          context.stroke();
        }
      }

      const grainIn = ease((time - .55) / 1.35);
      const grainOut = 1 - ease((time - 5.1) / 1.35);
      for (const grain of grains) {
        const alignment = ease((time - 1.9 - grain.phase * 1.55) / 2.65);
        const radius = dim * grain.depth * (.64 - time * .022);
        const angle = grain.angle + time * (.22 + grain.phase * .32);
        const x = mix(cx + Math.cos(angle) * radius * 1.65, cx + grain.x * markHeight, alignment);
        const y = mix(cy + Math.sin(angle) * radius * .63, cy + grain.y * markHeight, alignment);
        const size = mix(.55 + grain.phase * 1.1, 1.24, alignment);
        context.fillStyle = `rgba(224,230,247,${grainIn * grainOut * grain.light * (.65 + .35 * Math.sin(time * 2.7 + grain.phase * 11))})`;
        context.fillRect(x, y, size, size);
      }
      if (mark.current) {
        mark.current.style.opacity = String(ease((time - 4.65) / 1.24));
        mark.current.style.transform = `translate(-50%, -50%) scale(${mix(1.045, .96, ease((time - 4.5) / 3.6))})`;
        mark.current.style.setProperty("--scan", `${mix(-75, 170, ease((time - 5.6) / 1.75))}%`);
      }
      if (time > 8.62) target.parentElement?.style.setProperty("--film-opacity", String(1 - ease((time - 8.62) / .98)));
      if (t < 1) frame = requestAnimationFrame(draw);
      else finish();
    }

    const keys = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Tab") finish();
    };
    const motion = () => { if (reduced.matches) finish(); };
    size();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", size);
    window.addEventListener("keydown", keys);
    reduced.addEventListener("change", motion);
    return () => {
      cancelAnimationFrame(frame);
      source.onload = null;
      window.removeEventListener("resize", size);
      window.removeEventListener("keydown", keys);
      reduced.removeEventListener("change", motion);
    };
  }, [play]);

  if (!play) return null;
  return <div className="brand-film" role="region" aria-label="Abertura da NexusTech">
    <canvas ref={canvas} aria-hidden="true" />
    <div ref={mark} className="film-mark" aria-hidden="true" style={{ "--mark-source": `url(${sitePath("/media/nexus-mark.webp")})` } as CSSProperties} />
    <button type="button" onClick={finish}>Pular abertura <span aria-hidden="true">↗</span></button>
    <div className="film-progress" aria-hidden="true"><span ref={progress} /></div>
  </div>;
}

export function ReplayOpening() {
  const pathname = usePathname();
  if (pathname !== "/") return <a className="replay-film" href={sitePath("/?abertura=1")}>Rever abertura <span aria-hidden="true">↗</span></a>;
  return <button type="button" className="replay-film" onClick={() => window.dispatchEvent(new Event(replayEvent))}>Rever abertura <span aria-hidden="true">↗</span></button>;
}
