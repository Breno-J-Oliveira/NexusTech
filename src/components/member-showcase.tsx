import Image from "next/image";
import { members, memberPath, type Member } from "../content/members";
import { sitePath } from "../lib/site";
import styles from "./member-showcase.module.css";

export function MemberPortrait({ member, decorative = false }: {
  member: Member;
  decorative?: boolean;
}) {
  const { name, portrait, initials } = member;

  return <div className={styles.portrait} data-member={member.id}>
    {portrait
      ? <Image unoptimized src={sitePath(`/media/membros/${member.id}.webp`)}
          width={portrait.width} height={portrait.height}
          alt={decorative ? "" : `Retrato de ${name}`}
          style={{ objectPosition: portrait.position }} />
      : <span className={styles.initials} aria-hidden="true">{initials}</span>}
  </div>;
}

export function MemberList({ heading = "h3" }: { heading?: "h2" | "h3" }) {
  const Heading = heading;

  return <ul className={styles.grid} role="list">
    {members.map((member) => <li key={member.id} data-enter>
      <a className={styles.card} href={sitePath(memberPath(member.id))}>
        <MemberPortrait member={member} decorative />
        <div className={styles.cardName}>
          <Heading>{member.name}</Heading>
          <span aria-hidden="true">↗</span>
        </div>
      </a>
    </li>)}
  </ul>;
}

export function MemberShowcase() {
  return <section id="equipe" className={styles.showcase} aria-labelledby="members-heading">
    <div className="wrap">
      <div className={styles.intro} data-enter>
        <h2 id="members-heading">A equipe NexusTech</h2>
        <p>Conheça quem participou dos trabalhos reunidos neste acervo.</p>
      </div>
      <MemberList />
      <a className={styles.allLink} href={sitePath("/equipe/")}>Conhecer a equipe <span aria-hidden="true">↗</span></a>
    </div>
  </section>;
}
