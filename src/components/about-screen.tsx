import Image from "next/image";
import { aboutGallery } from "../content/about-gallery";
import { sitePath } from "../lib/site";
import styles from "./about-screen.module.css";

export function AboutScreen() {
  return (
    <section className={`chapter ${styles.screen}`} id="sobre" aria-labelledby="about-home-title">
      <div className={styles.inner}>
        <div className={styles.layout}>
          <div className={styles.copy}>
            <p className={styles.sectionLabel}>Sobre a NexusTech</p>
            <h2 id="about-home-title">Empresa fictícia. Projetos reais.</h2>
            <p className={styles.lead}>
              Breno Oliveira criou a NexusTech no curso Técnico em Desenvolvimento
              de Sistemas do SENAI para reunir uma equipe em torno de problemas
              que podíamos resolver com tecnologia.
            </p>
            <p>
              Começamos na bancada, testando sensores e luzes para um cruzamento.
              Levamos essa prática para a web, passamos por identidade e controle
              de acesso e chegamos ao Nexly, o TCC que conectou agenda, estoque e
              vendas para pequenos negócios.
            </p>
          </div>

          <fieldset className={styles.gallery}>
            <legend className="sr-only">Selecionar imagem do acervo NexusTech</legend>
            <div className={styles.images}>
              {aboutGallery.map((item, index) => (
                <figure className={styles.item} key={item.id} data-fit={item.fit}>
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
                      loading="lazy"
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
