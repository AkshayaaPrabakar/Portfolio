"use client";

import Reveal from "../Reveal/Reveal";
import { profile } from "@/content/profile";
import shared from "./Sections.module.css";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="projects" className={`${shared.section} ${shared.alt}`}>
      <div className={shared.inner}>
        <Reveal className={shared.head}>
          <span className={shared.eyebrow}>Selected Work</span>
          <h2 className={shared.title}>
            Things I’ve <span className={shared.titleAccent}>built.</span>
          </h2>
        </Reveal>

        <Reveal className={styles.grid} stagger={0.14} y={56}>
          {profile.projects.map((p, i) => (
            <article key={p.name} className={styles.card}>
              <span className={styles.index}>0{i + 1}</span>
              <div className={styles.body}>
                <span className={styles.meta}>{p.meta}</span>
                <h3 className={styles.name}>{p.name}</h3>
                <p className={styles.blurb}>{p.blurb}</p>
                <div className={styles.stack}>
                  {p.stack.map((s) => (
                    <span key={s} className={styles.stackItem}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className={styles.glow} aria-hidden="true" />
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
