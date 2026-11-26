import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Expertise from "@/components/sections/Expertise";
import Experience from "@/components/sections/Experience";
import CtaBanner from "@/components/sections/CtaBanner";
import BeyondCode from "@/components/sections/BeyondCode";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Expertise />
        <Experience />
        <CtaBanner />
        <BeyondCode />
      </main>
    </>
  );
}