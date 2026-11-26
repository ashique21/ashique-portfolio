import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <SectionHeading eyebrow="Experience">
            Where I&apos;ve{" "}
            <span className="font-serif italic">worked</span> and learned.
          </SectionHeading>
        </Reveal>

        <ol className="mt-14">
          {experience.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <li className="grid gap-4 border-t border-line py-10 md:grid-cols-[220px_1fr] md:gap-10">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-muted">
                    {item.period}
                  </p>
                  <span className="mt-3 inline-block rounded-full border border-line px-3 py-1 font-mono text-xs text-charcoal">
                    {item.kind}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-medium tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-muted">{item.organisation}</p>
                  <ul className="mt-5 max-w-2xl space-y-3">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 leading-relaxed text-charcoal"
                      >
                        <span
                          aria-hidden
                          className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-ink"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </Reveal>
          ))}
          <li aria-hidden className="border-t border-line" />
        </ol>
      </div>
    </section>
  );
}