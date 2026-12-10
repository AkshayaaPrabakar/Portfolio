"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import styles from "./Nav.module.css";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > window.innerHeight * 0.6);
        ticking.current = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onLink = (e, href) => {
    e.preventDefault();
    document
      .querySelector(href)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className={`${styles.nav} ${scrolled ? styles.solid : ""}`}>
      <a
        href="#top"
        className={styles.brand}
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      >
        <span className={styles.mark}>{profile.firstName[0]}{profile.lastName[0]}</span>
        <span className={styles.name}>
          {profile.firstName} {profile.lastName}
        </span>
      </a>

      <nav className={styles.links}>
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={styles.link}
            onClick={(e) => onLink(e, l.href)}
          >
            {l.label}
          </a>
        ))}
      </nav>

      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.cta}
      >
        Get in touch
      </a>
    </header>
  );
}
