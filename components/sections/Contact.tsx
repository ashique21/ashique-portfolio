import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/data";

const links = [
  { label: "GitHub", href: siteConfig.github },
  { label: "LinkedIn", href: siteConfig.linkedin },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-36">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            Contact
          </p>
          <h2 className="mt-4 max-w-3xl text-4xl font-light leading-tight tracking-tight sm:text-6xl">
            Let&apos;s build something{" "}
            <span className="font-serif italic">worth shipping</span>.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <a
            href={`mailto:${siteConfig.email}`}
            className="group mt-12 inline-flex items-center gap-3 break-all border-b border-ink pb-2 text-2xl font-light tracking-tight transition-colors hover:text-muted sm:text-5xl lg:text-7xl"
          >
            {siteConfig.email}
            <ArrowUpRight
              aria-hidden
              className="hidden h-8 w-8 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:block lg:h-12 lg:w-12"
            />
          </a>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 text-sm">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium transition-colors hover:text-muted"
              >
                {link.label} <ArrowUpRight size={14} />
              </a>
            ))}
            <span className="text-muted">{siteConfig.location}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}