"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Media, Project } from "../../content/types";
import styles from "./case.module.css";

function ChapterMedia({ media }: { media: Media }) {
  return (
    <figure>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={media.src} width={media.width} height={media.height} alt={media.alt} loading="lazy" decoding="async" />
      <figcaption>{media.caption}</figcaption>
    </figure>
  );
}

type ChapterProps = { steps: Project["steps"]; projectSlug: string };

export function CaseChapters({ steps, projectSlug }: ChapterProps) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [pedestrian, setPedestrian] = useState(false);
  const offset = pedestrian ? 1 : 0;
  const visibleSteps = steps.slice(offset);
  const current = visibleSteps[active];
  if (!current) return null;

  function selectPath(isPedestrian: boolean) {
    if (isPedestrian === pedestrian) return;
    setActive(0);
    setPedestrian(isPedestrian);
  }

  return (
    <div className={styles.chapters}>
      <div className={styles.interactiveSteps}>
        {projectSlug === "keeper" && (
          <div className={styles.pathChoice} role="group" aria-label="Caminho de acesso">
            <button type="button" aria-pressed={!pedestrian} onClick={() => selectPath(false)}>
              Veículo
            </button>
            <button type="button" aria-pressed={pedestrian} onClick={() => selectPath(true)}>
              Pedestre
            </button>
          </div>
        )}
        <ol aria-label="Etapas do fluxo" className={styles.stepList}>
          {visibleSteps.map((step, index) => (
            <li key={step.title}>
              <button
                type="button"
                aria-pressed={index === active}
                onClick={() => setActive(index)}
              >
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {step.title}
              </button>
            </li>
          ))}
        </ol>
        <div className={styles.stage} aria-live="polite">
          <motion.div
            className={styles.chapterContent}
            key={active + offset}
            initial={reduceMotion || active === 0 ? false : { opacity: 0.4, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.26 }}
          >
            <div>
              <h3>{current.title}</h3>
              <p>{current.text}</p>
            </div>
            {current.media ? <ChapterMedia media={current.media} /> : (
              <figure className={styles.diagram}>
                <ol className={styles.diagramSteps} aria-label="Posição no fluxo">
                  {visibleSteps.map((step, index) => (
                    <li key={step.title} aria-current={index === active ? "step" : undefined}>
                      <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                      {step.title}
                    </li>
                  ))}
                </ol>
                <figcaption>Ilustração do fluxo de {projectSlug === "keeper" ? "acesso" : "trabalho"}.</figcaption>
              </figure>
            )}
          </motion.div>
        </div>
      </div>
      <noscript>
        <ol className={styles.staticSteps}>
          {steps.map((step, index) => (
            <li key={step.title} id={`etapa-${index + 1}`} tabIndex={-1}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              {step.media && <ChapterMedia media={step.media} />}
            </li>
          ))}
        </ol>
      </noscript>
    </div>
  );
}

const phases = [
  { label: "Verde · veículos podem seguir", status: "Pedestres aguardam.", color: "#83dbaa" },
  { label: "Amarelo · atenção", status: "A fase de passagem está terminando.", color: "#f7cc78" },
  { label: "Vermelho · veículos param", status: "Fase de travessia de pedestres.", color: "#ffaaa8" },
];

export function SignalDemo() {
  const [phase, setPhase] = useState(0);
  const current = phases[phase];

  return (
    <div className={styles.signal}>
      <div aria-hidden="true" className={styles.lights}>
        {phases.map((item, index) => (
          <span key={item.label} style={{ backgroundColor: item.color, opacity: index === phase ? 1 : 0.22 }} />
        ))}
      </div>
      <div>
        <h3>Teste o ciclo</h3>
        <p>Representação didática do semáforo, com avanço manual.</p>
        <p role="status"><strong>{current.label}</strong><br />{current.status}</p>
        <button className="button" type="button" onClick={() => setPhase((phase + 1) % phases.length)}>
          Avançar fase
        </button>
      </div>
    </div>
  );
}
