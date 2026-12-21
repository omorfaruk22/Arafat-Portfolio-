import fs from "fs";
import path from "path";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

/**
 * The CV photograph (public/images/profile.jpg) is used automatically when
 * present; otherwise the hero renders the AR monogram placeholder.
 */
const profilePhotoPath = path.join(process.cwd(), "public", "images", "profile.jpg");
const hasProfilePhoto = fs.existsSync(profilePhotoPath);

export default function Home() {
  return (
    <>
      <Hero hasProfilePhoto={hasProfilePhoto} />
      <About />
      <Highlights />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Contact />
    </>
  );
}
