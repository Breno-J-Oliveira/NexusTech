"use client";

import { useEffect, useRef, useState } from "react";
import { members, memberPath } from "../content/members";
import { sitePath } from "../lib/site";
import { MemberPortrait } from "./member-showcase";
import styles from "./team-screen.module.css";

export function TeamScreen() {
  const [selected, setSelected] = useState(0);
  const [rotating, setRotating] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogTrigger = useRef<HTMLButtonElement>(null);
  const member = members[selected];

  useEffect(() => {
    if (!rotating) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !dialog.current?.open) setSelected((n) => (n + 1) % members.length);
    }, 6500);
    const stop = () => { if (motion.matches) setRotating(false); };
    motion.addEventListener("change", stop);
    return () => {
      window.clearInterval(timer);
      motion.removeEventListener("change", stop);
    };
  }, [rotating]);

  function move(offset: number) {
    setRotating(false);
    setSelected((current) => (current + offset + members.length) % members.length);
  }

  return <section id="equipe" className={`chapter ${styles.chapter}`} aria-labelledby="team-screen-heading">
    <div className={`chapter-wrap ${styles.layout}`}>
      <div className={styles.content}>
        <header className={styles.intro}>
          <h2 id="team-screen-heading">Equipe NexusTech</h2>
          <p>As pessoas por trás dos projetos.</p>
        </header>
        <div className={styles.controls}>
          <button type="button" aria-label="Pessoa anterior" onClick={() => move(-1)}>←</button>
          <span aria-label={`Pessoa ${selected + 1} de ${members.length}`}>{selected + 1} / {members.length}</span>
          <button type="button" aria-label="Próxima pessoa" onClick={() => move(1)}>→</button>
          <button type="button" className={styles.rotation} onClick={() => setRotating(!rotating)}>{rotating ? "Pausar rotação" : "Iniciar rotação"}</button>
        </div>
        <ul className={styles.list} role="list" aria-label="Selecionar integrante">
          {members.map((candidate, index) => <li key={candidate.id}>
            <button type="button" className={styles.person} aria-pressed={index === selected}
              onClick={() => { setRotating(false); setSelected(index); }}>
              <MemberPortrait member={candidate} decorative />
              <span>{candidate.name}</span>
            </button>
          </li>)}
        </ul>
        <a className={styles.directory} href={sitePath("/equipe/")}>Ver todos os perfis <span aria-hidden="true">↗</span></a>
      </div>
      <div className={styles.feature}>
        <div key={member.id} className={styles.featurePortrait}>
          <MemberPortrait member={member} decorative />
        </div>
        <div className={styles.featureCaption}>
          <div className={styles.featureIdentity} aria-live={rotating ? "off" : "polite"} aria-atomic="true"><h3>{member.name}</h3><p>{member.currentBio ?? member.description}</p></div>
          <button ref={dialogTrigger} type="button" className={styles.bioTrigger}
            aria-haspopup="dialog" onClick={() => { setRotating(false); dialog.current?.showModal(); }}>Ver perfil</button>
        </div>
      </div>
    </div>
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="team-bio-name" aria-describedby="team-bio-description"
      onClose={() => dialogTrigger.current?.focus()}>
      <header className={styles.dialogHeader}>
        <h3 id="team-bio-name">{member.name}</h3>
        <form method="dialog">
          <button type="submit" aria-label="Fechar perfil">×</button>
        </form>
      </header>
      <div className={styles.bioSummary}>
        <MemberPortrait member={member} decorative />
        <div>
          <p className={styles.bioLabel}>{member.currentBio ? "Atuação atual" : "NexusTech no SENAI"}</p>
          <p id="team-bio-description">{member.currentBio ?? member.description}</p>
        </div>
      </div>
      <div className={styles.dialogLinks}>
        {member.links.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        <a href={sitePath(memberPath(member.id))}>Abrir página individual <span aria-hidden="true">↗</span></a>
      </div>
    </dialog>
  </section>;
}
