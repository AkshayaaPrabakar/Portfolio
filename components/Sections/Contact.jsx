"use client";

import Reveal from "../Reveal/Reveal";
import { profile } from "@/content/profile";
import shared from "./Sections.module.css";
import styles from "./Contact.module.css";

export default function Contact() {
  const { firstName, lastName, email, phone, linkedin, linkedinLabel } =
    profile;

  return (
    <section id="contact" className={styles.wrap}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={shared.inner}>
        {/* Education + certifications */}
        <Reveal className={styles.eduRow} stagger={0.1} y={40}>
          {profile.education.map((e) => (
            <div key={e.degree} className={styles.edu}>
              <span className={styles.eduPeriod}>{e.period}</span>
              <h3 className={styles.eduDegree}>{e.degree}</h3>
              <p className={styles.eduSchool}>
                {e.school} · {e.location}
              </p>
              <span className={styles.eduScore}>{e.score}</span>
            </div>
          ))}
          <div className={styles.edu}>
            <span className={styles.eduPeriod}>Certification</span>
            {profile.certifications.map((c) => (
              <h3 key={c} className={styles.eduDegree}>
                {c}
              </h3>
            ))}
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal className={styles.cta}>
          <span className={shared.eyebrow}>Let’s build</span>
          <h2 className={styles.ctaTitle}>
            Have an idea worth{" "}
            <span className={shared.titleAccent}>engineering?</span>
          </h2>
          <p className={styles.ctaCopy}>
            I’m open to roles and collaborations in data engineering — as well
            as AI and software engineering. The fastest way to reach me is
            email.
          </p>

          <a className={styles.mailBtn} href={`mailto:${email}`}>
            {email}
            <ArrowIcon />
          </a>

          <div className={styles.links}>
            <a href={`tel:${phone.replace(/\s+/g, "")}`} className={styles.link}>
              {phone}
            </a>
            <span className={styles.sep}>·</span>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              {linkedinLabel}
            </a>
          </div>
        </Reveal>

        {/* Footer */}
        <footer className={styles.footer}>
          <span className={styles.brand}>
            {firstName} {lastName}
          </span>
          <span className={styles.fineprint}>
            © {profile.copyrightYear || 2026} · Designed & built with Next.js,
            Three.js & GSAP
          </span>
        </footer>
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        d="M7 17L17 7M17 7H9M17 7v8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
