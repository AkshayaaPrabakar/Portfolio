"use client";

import Reveal from "../Reveal/Reveal";
import { profile } from "@/content/profile";
import shared from "./Sections.module.css";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <section id="experience" className={`${shared.section} ${shared.alt}`}>
      <div className={shared.inner}>
        <Reveal className={shared.head}>
          <span className={shared.eyebrow}>Experience</span>
          <h2 className={shared.title}>
            Three years across{" "}
            <span className={shared.titleAccent}>data, AI & engineering.</span>
          </h2>
        </Reveal>

        <ol className={styles.timeline}>
          {profile.experience.map((job) => (
            <Reveal as="li" key={job.company + job.period} className={styles.item} y={40}>
              <div className={styles.marker} aria-hidden="true">
                <span className={styles.dot} />
              </div>

              <div className={styles.card}>
                <div className={styles.cardHead}>
                  <div>
                    <h3 className={styles.role}>{job.role}</h3>
                    <p className={styles.company}>
                      {job.company} <span className={styles.dotsep}>·</span>{" "}
                      <span className={styles.loc}>{job.location}</span>
                    </p>
                  </div>
                  <span className={styles.period}>{job.period}</span>
                </div>

                <ul className={styles.points}>
                  {job.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>

                <div className={styles.tags}>
                  {job.tags.map((t) => (
                    <span key={t} className={styles.tag}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
