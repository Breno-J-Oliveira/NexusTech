"use client";

import { themeStyle } from "../lib/theme";
import { useState } from "react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { projectPath, sitePath } from "../lib/site";
import { ProjectImage } from "./project-image";
import type { Project } from "../content/types";

export function ProjectRail({ projects }: { projects: readonly Project[] }) {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const project = projects[active];
  return <div className="hero-rail" data-theme={project.slug} style={themeStyle(project.theme)}>
    <MotionConfig reducedMotion="user">
      <figure className="rail-figure">
        <div className="rail-image">
          <motion.div key={project.slug} initial={active && !reduced ? { opacity: .5 } : false}
            animate={{ opacity: 1 }} transition={{ duration: reduced ? 0 : .3 }}>
            <ProjectImage media={project.hero} eager={!active} />
          </motion.div>
        </div>
        <figcaption><span>{project.title}</span><span>{project.category}</span></figcaption>
      </figure>
    </MotionConfig>
    <ol className="rail-index" aria-label="Cronologia dos projetos">
      {projects.map((item, index) => <li key={item.slug}>
        <a href={sitePath(projectPath(item.slug))} data-selected={active === index} onFocus={() => setActive(index)}
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setActive(index); }}>
          <span className="rail-number">{String(index + 1).padStart(2, "0")}</span>
          <span className="rail-thumb"><ProjectImage media={item.hero} decorative /></span>
          <span>{item.slug === "arduino" ? "Arduino" : item.title}</span>
        </a>
      </li>)}
    </ol>
  </div>;
}
