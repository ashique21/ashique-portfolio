import {
  Globe,
  Terminal,
  Brain,
  Coffee,
  Database,
  Users,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { expertise, alsoUse, type ExpertiseArea } from "@/lib/data";

const icons: Record<ExpertiseArea["icon"], LucideIcon> = {
  web: Globe,
  python: Terminal,
  ai: Brain,
  java: Coffee,
  data: Database,
  coordination: Users,
};

export default function Expertise() {
  return (
    <section id="expertise" className="bg-mist py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <SectionHeading eyebrow="Expertise">
            What I build with, and how I{" "}
            <span className="font-serif italic">deliver</span>.
          </SectionHeading>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((area, index) => {
            const Icon = icons[area.icon];
            return (
              <Reveal key={area.title} delay={(index % 3) * 0.08}>
                <div
                  className={`flex h-full flex-col rounded-2xl p-7 transition-transform duration-300 hover:-translate-y-1 ${
                    area.dark ? "bg-ink text-paper" : "bg-paper"
                  }`}
                >
                  <Icon
                    size={22}
                    strokeWidth={1.5}
                    className={area.dark ? "text-paper" : "text-ink"}
                  />
                  <h3 className="mt-6 text-xl font-medium tracking-tight">
                    {area.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      area.dark ? "text-paper/70" : "text-muted"
                    }`}
                  >
                    {area.description}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2 pt-1">
                    {area.skills.map((skill) => (
                      <li
                        key={skill}
                        className={`rounded-full border px-3 py-1 font-mono text-xs ${
                          area.dark
                            ? "border-paper/25 text-paper/90"
                            : "border-line text-charcoal"
                        }`}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 text-sm text-muted">
            <span className="font-mono text-xs uppercase tracking-widest">
              Also
            </span>
            <span className="ml-4">{alsoUse.join(" · ")}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}