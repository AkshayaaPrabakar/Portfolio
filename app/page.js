import Nav from "@/components/Nav/Nav";
import VideoIntro from "@/components/VideoIntro/VideoIntro";
import About from "@/components/Sections/About";
import Experience from "@/components/Sections/Experience";
import Skills from "@/components/Sections/Skills";
import Projects from "@/components/Sections/Projects";
import Contact from "@/components/Sections/Contact";
import { profile } from "@/content/profile";

export default function Home() {
  return (
    <main id="top">
      <Nav />

      <VideoIntro
        tagline={profile.tagline}
        currentLine={profile.heroCurrent}
        firstName={profile.firstName}
        lastName={profile.lastName}
        role={profile.heroRole}
        videoSrc="/videos/hero.mp4"
        nextSectionId="about"
      />

      <About />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}
