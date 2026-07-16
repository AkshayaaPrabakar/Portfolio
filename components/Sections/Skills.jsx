"use client";

import Reveal from "../Reveal/Reveal";
import { profile } from "@/content/profile";
import shared from "./Sections.module.css";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <section id="skills" className={shared.section}>
      <div className={shared.inner}>
        <Reveal className={shared.head}>
          <span className={shared.eyebrow}>Capabilities</span>
          <h2 className={shared.title}>
            A full-stack{" "}
            <span className={shared.titleAccent}>data & AI toolkit.</span>
          </h2>
          <p className={shared.lede}>
            From large-scale data pipelines and cloud infrastructure through to
            the generative AI and agents that run on top of them.
          </p>
        </Reveal>

        <Reveal className={styles.grid} stagger={0.1} y={50}>
          {profile.skills.map((group) => (
            <div key={group.group} className={styles.group}>
              <h3 className={styles.groupTitle}>{group.group}</h3>
              <ul className={styles.items}>
                {group.items.map((item) => (
                  <li key={item} className={styles.chip}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
