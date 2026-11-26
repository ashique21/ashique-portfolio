import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/sections/ProjectCard";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <SectionHeading eyebrow="Featured projects">
            Selected <span className="font-serif italic">work</span>.
          </SectionHeading>
        </Reveal>

        <div className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal
              key={project.title}
              delay={index === 0 ? 0 : (index % 2) * 0.1}
              className={index === 0 ? "md:col-span-2" : ""}
            >
              <ProjectCard
                project={project}
                index={index}
                featured={index === 0}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}