"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import CinematicLayer from "../CinematicLayer/CinematicLayer";
import styles from "./VideoIntro.module.css";

/**
 * VideoIntro — fullscreen sticky cinematic hero.
 *
 * Props:
 *  - tagline        small uppercase line above the name
 *  - currentLine    quiet current-role line under the tagline
 *  - firstName      large stacked name (line 1)
 *  - lastName       large stacked name (line 2)
 *  - role           detailed subtitle/role copy
 *  - videoSrc       path to the talking-head video (drop yours in /public/videos)
 *  - poster         optional poster image while the video loads
 *  - nextSectionId  id of the section the scroll indicator scrolls to
 */
export default function VideoIntro({
  tagline = "Creative Developer",
  currentLine,
  firstName = "Your",
  lastName = "Name",
  role = "Frontend engineer crafting immersive cinematic web experiences.",
  videoSrc = "/videos/hero.mp4",
  poster,
  nextSectionId = "work",
}) {
  const rootRef = useRef(null);
  const videoRef = useRef(null);
  const bgVideoRef = useRef(null);
  const contentRef = useRef(null);

  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false);
  const [showHint, setShowHint] = useState(true);

  // Keep the ambient (blurred) layer in lockstep with the foreground video.
  const syncBg = useCallback(() => {
    const v = videoRef.current;
    const bg = bgVideoRef.current;
    if (!v || !bg) return;
    if (Math.abs(bg.currentTime - v.currentTime) > 0.3) {
      bg.currentTime = v.currentTime;
    }
  }, []);

  // --- Controls --------------------------------------------------------------
  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = next;
    setMuted(next);
    if (!next) {
      setShowHint(false);
      // unmuting often requires the play() promise to resolve again
      v.play().catch(() => {});
    }
  }, []);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    const bg = bgVideoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      bg?.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      bg?.pause();
      setPlaying(false);
    }
  }, []);

  const scrollNext = useCallback(() => {
    const el = document.getElementById(nextSectionId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else
      window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth",
      });
  }, [nextSectionId]);

  // --- Autoplay kick + readiness --------------------------------------------
  useEffect(() => {
    const v = videoRef.current;
    const bg = bgVideoRef.current;
    if (!v) return;

    const onReady = () => setReady(true);
    v.addEventListener("loadeddata", onReady);
    v.addEventListener("timeupdate", syncBg);

    // best-effort autoplay (muted autoplay is allowed by browsers)
    const kick = () => {
      v.play().catch(() => setPlaying(false));
      bg?.play().catch(() => {});
    };
    if (v.readyState >= 2) {
      onReady();
      kick();
    } else {
      v.addEventListener("canplay", kick, { once: true });
    }

    return () => {
      v.removeEventListener("loadeddata", onReady);
      v.removeEventListener("timeupdate", syncBg);
      v.removeEventListener("canplay", kick);
    };
  }, [syncBg]);

  // Pause (and silence) the hero once it leaves the viewport.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const pauseBoth = () => {
      const v = videoRef.current;
      const bg = bgVideoRef.current;
      if (!v) return;
      v.pause();
      bg?.pause();
      setPlaying(false);
    };

    const playBoth = () => {
      const v = videoRef.current;
      const bg = bgVideoRef.current;
      if (!v) return;
      v.play().catch(() => setPlaying(false));
      bg?.play().catch(() => {});
      setPlaying(true);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          playBoth();
        } else {
          pauseBoth();
        }
      },
      { threshold: [0, 0.25, 0.4, 0.6, 1] }
    );

    io.observe(root);
    return () => io.disconnect();
  }, []);

  // --- Auto-hide the "Tap for sound" hint -----------------------------------
  useEffect(() => {
    if (!showHint) return;
    const t = setTimeout(() => setShowHint(false), 6500);
    return () => clearTimeout(t);
  }, [showHint]);

  // --- GSAP entrance + load fade --------------------------------------------
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // page fade-in
      gsap.to(rootRef.current, {
        autoAlpha: 1,
        duration: 1.1,
        ease: "power2.out",
      });

      if (prefersReduced) {
        gsap.set(`.${styles.animItem}`, { autoAlpha: 1, y: 0 });
        gsap.set(`.${styles.scrollCue}`, { autoAlpha: 1 });
        return;
      }

      const tl = gsap.timeline({ delay: 0.35 });
      tl.from(`.${styles.tagline}`, {
        autoAlpha: 0,
        y: 24,
        duration: 1,
        ease: "power3.out",
      })
        .from(
          `.${styles.current}`,
          {
            autoAlpha: 0,
            y: 16,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.75"
        )
        .from(
          `.${styles.nameLine}`,
          {
            autoAlpha: 0,
            yPercent: 120,
            duration: 1.25,
            ease: "expo.out",
            stagger: 0.12,
          },
          "-=0.6"
        )
        .from(
          `.${styles.role}`,
          {
            autoAlpha: 0,
            y: 26,
            duration: 1.1,
            ease: "power3.out",
          },
          "-=0.8"
        )
        .from(
          `.${styles.controls} > *`,
          {
            autoAlpha: 0,
            y: 16,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.08,
          },
          "-=0.7"
        )
        .to(
          `.${styles.scrollCue}`,
          { autoAlpha: 1, duration: 0.9, ease: "power2.out" },
          "-=0.4"
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.hero} aria-label="Intro">
      <div className={styles.sticky}>
        {/* Ambient blurred background layer (duplicate of the same video) */}
        <video
          ref={bgVideoRef}
          className={styles.bgVideo}
          src={videoSrc}
          poster={poster}
          muted
          loop
          playsInline
          preload="auto"
          tabIndex={-1}
          aria-hidden="true"
        />

        {/* Foreground hero video */}
        <div className={styles.fgWrap}>
          <video
            ref={videoRef}
            className={`${styles.fgVideo} ${ready ? styles.fgReady : ""}`}
            src={videoSrc}
            poster={poster}
            muted={muted}
            loop
            playsInline
            preload="auto"
            aria-label="Talking-head intro film"
          />
        </div>

        {/* Cinematic three.js bokeh field */}
        <CinematicLayer className={styles.particles} />

        {/* Cinematic gradient overlays */}
        <div className={styles.grain} aria-hidden="true" />
        <div className={styles.vignette} aria-hidden="true" />
        <div className={styles.gradientTop} aria-hidden="true" />
        <div className={styles.gradientBottom} aria-hidden="true" />
        <div className={styles.warmGlow} aria-hidden="true" />

        {/* Landing content */}
        <div className={styles.content} ref={contentRef}>
          <p className={`${styles.tagline} ${styles.animItem}`}>{tagline}</p>
          {currentLine ? (
            <p className={`${styles.current} ${styles.animItem}`}>{currentLine}</p>
          ) : null}

          <h1 className={styles.name}>
            <span className={styles.nameMask}>
              <span className={styles.nameLine}>{firstName}</span>
            </span>
            <span className={styles.nameMask}>
              <span className={`${styles.nameLine} ${styles.nameAccent}`}>
                {lastName}
              </span>
            </span>
          </h1>

          <p className={`${styles.role} ${styles.animItem}`}>{role}</p>
        </div>

        {/* Glassmorphism controls */}
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.glassBtn}
            onClick={togglePlay}
            aria-label={playing ? "Pause video" : "Play video"}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>

          <button
            type="button"
            className={`${styles.glassBtn} ${
              muted ? "" : styles.glassBtnActive
            }`}
            onClick={toggleMute}
            aria-label={muted ? "Unmute video" : "Mute video"}
          >
            {muted ? <MuteIcon /> : <SoundIcon />}
          </button>

          {/* Tap-for-sound badge */}
          <button
            type="button"
            className={`${styles.soundHint} ${
              showHint && muted ? styles.soundHintShow : ""
            }`}
            onClick={toggleMute}
            aria-hidden={!(showHint && muted)}
            tabIndex={showHint && muted ? 0 : -1}
          >
            <span className={styles.soundPulse} />
            Tap for sound
          </button>
        </div>

        {/* Scroll indicator */}
        <button
          type="button"
          className={styles.scrollCue}
          onClick={scrollNext}
          aria-label="Scroll to next section"
        >
          <span className={styles.scrollLabel}>Scroll</span>
          <span className={styles.scrollTrack}>
            <span className={styles.scrollPulse} />
          </span>
        </button>
      </div>
    </section>
  );
}

/* --- Inline icons (no asset deps) ------------------------------------------ */
function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M8 5v14l11-7z" fill="currentColor" />
    </svg>
  );
}
function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
      <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
    </svg>
  );
}
function MuteIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        d="M4 9v6h4l5 5V4L8 9H4z"
        fill="currentColor"
      />
      <path
        d="M16 9l5 5m0-5l-5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
function SoundIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M4 9v6h4l5 5V4L8 9H4z" fill="currentColor" />
      <path
        d="M16 8.5a4 4 0 0 1 0 7M18.5 6a7 7 0 0 1 0 12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
