"use client";

import Reveal from "../Reveal/Reveal";
import { profile } from "@/content/profile";
import shared from "./Sections.module.css";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={shared.section}>
      <div className={shared.inner}>
        <Reveal className={shared.head}>
          <span className={shared.eyebrow}>About</span>
          <h2 className={shared.title}>
            Data systems first —{" "}
            <span className={shared.titleAccent}>intelligence on top.</span>
          </h2>
          <p className={shared.lede}>{profile.summary}</p>
        </Reveal>

        {/* Stats */}
        <Reveal className={styles.stats} stagger={0.1}>
          {profile.stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </Reveal>

        {/* Capability pillars */}
        <Reveal className={styles.pillars} stagger={0.12} y={56}>
          {profile.pillars.map((p) => (
            <article key={p.title} className={styles.pillar}>
              <h3 className={styles.pillarTitle}>{p.title}</h3>
              <p className={styles.pillarBody}>{p.body}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
