import { About } from "@/components/site/About";
import { CaseNotes } from "@/components/site/CaseNotes";
import { Nav, ScrollProgress } from "@/components/site/Chrome";
import { Contact } from "@/components/site/Contact";
import { Credentials } from "@/components/site/Credentials";
import { ErpModules } from "@/components/site/ErpModules";
import { Experience } from "@/components/site/Experience";
import { Footer } from "@/components/site/Footer";
import { GameDream } from "@/components/site/GameDream";
import { Hero } from "@/components/site/Hero";
import { Journey } from "@/components/site/Journey";
import { Loader } from "@/components/site/Loader";
import { Projects } from "@/components/site/Projects";
import { Toolbox } from "@/components/site/Toolbox";

export default function Home() {
  return (
    <>
      <Loader />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <ErpModules />
        <CaseNotes />
        <Projects />
        <GameDream />
        <Toolbox />
        <Credentials />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
