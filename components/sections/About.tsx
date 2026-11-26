import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { aboutContent } from "@/lib/data";

export default function About() {
  const { paragraphs, highlights, education, languages } = aboutContent;

  return (
    <section id="about" className="bg-mist py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <SectionHeading eyebrow="About me">
            Building things that work,
            <br />
            and <span className="font-serif italic">people</span> who get
            them done.
          </SectionHeading>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal delay={0.1}>
            <div className="space-y-5 text-lg leading-relaxed text-charcoal">
              {paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-line bg-paper p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">
                Education
              </p>
              <p className="mt-3 text-lg font-medium">{education.degree}</p>
              <p className="mt-1 text-muted">
                {education.school} · {education.university}
              </p>
              <p className="mt-1 text-muted">{education.grade}</p>
              <p className="mt-5 border-t border-line pt-5 text-sm text-muted">
                {languages}
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4">
            {highlights.map((item, index) => {
              const content = (
                <>
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-xs uppercase tracking-widest text-muted">
                      {item.label}
                    </p>
                    {item.href && (
                      <ArrowUpRight size={18} className="text-muted" />
                    )}
                  </div>
                  <p className="mt-3 text-xl font-medium leading-snug">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </>
              );

              const cardClass =
                "block rounded-2xl bg-paper p-6 transition-transform duration-300 hover:-translate-y-1";

              return (
                <Reveal key={item.title} delay={0.15 + index * 0.08}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cardClass}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className={cardClass}>{content}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}