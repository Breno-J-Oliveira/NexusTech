import Image from "next/image";
import { projectPath, sitePath } from "../lib/site";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section className={`chapter ${styles.screen}`} aria-labelledby="not-found-title">
      <div className={`chapter-wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.code}>Erro 404</p>
          <h1 id="not-found-title">Página não encontrada</h1>
          <p>Esse endereço não existe no acervo da NexusTech.</p>
          <nav className={styles.links} aria-label="Voltar ao acervo">
            <a href={sitePath("/projetos/")}>Ver projetos <span aria-hidden="true">↗</span></a>
            <a href={sitePath(projectPath("nexly"))}>Conhecer o Nexly <span aria-hidden="true">↗</span></a>
            <a href={sitePath("/")}>Voltar ao início <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
        <Image
          className={styles.mark}
          unoptimized
          src={sitePath("/media/nexus-mark.webp")}
          alt=""
          width={107}
          height={117}
        />
      </div>
    </section>
  );
}
