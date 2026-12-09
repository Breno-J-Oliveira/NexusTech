import Image from "next/image";
import { aboutGallery } from "../content/about-gallery";
import { sitePath } from "../lib/site";
import styles from "./about-screen.module.css";

export function AboutGallery({ eager = false }: { eager?: boolean }) {
  return (
    <fieldset className={styles.gallery}>
      <legend className="sr-only">Selecionar imagem do acervo NexusTech</legend>
      <div className={styles.images}>
        {aboutGallery.map((item, index) => (
          <figure className={styles.item} key={item.id}>
            <input
              className="sr-only"
              type="radio"
              name="about-gallery"
              id={`about-gallery-${item.id}`}
              aria-label={item.title}
              aria-describedby={`about-caption-${item.id}`}
              defaultChecked={index === 0}
            />
            <label className={styles.image} htmlFor={`about-gallery-${item.id}`}>
              <Image
                src={sitePath(item.src)}
                width={item.width}
                height={item.height}
                alt={item.alt}
                unoptimized
                loading={eager && index === 0 ? "eager" : "lazy"}
                sizes="(max-width: 760px) 93vw, 53vw"
              />
              <span className={styles.thumbnailLabel}>{item.title}</span>
            </label>
            <figcaption className={styles.caption} id={`about-caption-${item.id}`}>
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </fieldset>
  );
}

export function AboutScreen() {
  return (
    <section className={`chapter ${styles.screen}`} id="sobre" aria-labelledby="about-home-title">
      <div className={styles.inner}>
        <div className={styles.layout}>
          <div className={styles.copy}>
            <p className={styles.sectionLabel}>Sobre a NexusTech</p>
            <h2 id="about-home-title">Nossa história no SENAI.</h2>
            <p className={styles.lead}>
              Nós nos conhecemos no Técnico em Desenvolvimento de Sistemas do SENAI.
              A NexusTech foi a empresa fictícia que criamos para
              trabalhar juntos e aprender a resolver problemas com software.
            </p>
            <p>
              Nosso primeiro cruzamento cabia numa maquete. No fim do curso,
              estávamos apresentando o Nexly para a turma e mostrando como um
              atendimento pode atualizar a agenda, registrar uma venda e dar
              baixa nos materiais usados.
            </p>
          </div>

          <AboutGallery />
        </div>

        <div className={styles.rule}>
          <a href={sitePath("/sobre/")}>
            Conhecer a história da NexusTech <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
