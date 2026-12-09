import { MemberList } from "../../components/member-showcase";
import styles from "../../components/member-showcase.module.css";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("Equipe", "Conheça quem participou dos projetos acadêmicos reunidos pela NexusTech.", "/equipe/");

export default function TeamPage() {
  return <div className={`wrap ${styles.directory}`}>
    <header className={styles.intro}>
      <h1>Equipe NexusTech</h1>
      <p>Sete integrantes passaram pela NexusTech. Em cada perfil, conheça a trajetória de quem participou e os projetos que essa pessoa ajudou a construir.</p>
    </header>
    <MemberList heading="h2" />
  </div>;
}
