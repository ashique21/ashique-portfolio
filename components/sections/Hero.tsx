import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";
import { siteConfig } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              {siteConfig.location}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 text-5xl font-light leading-[0.98] tracking-tight sm:text-7xl lg:text-8xl">
              Hi, I&apos;m
              <br />
              <span className="font-serif italic">Muhammed</span> Ashique.
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl text-xl text-charcoal sm:text-2xl">
              Software Developer crafting modern digital experiences.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              I build modern web applications and intelligent solutions with
Next.js, Python, and AI/ML, and I enjoy organising people and plans
to get projects delivered.
            </p>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={`mailto:${siteConfig.email}`}>
                Get in touch
              </ButtonLink>
              <ButtonLink href="#projects" variant="secondary">
                View projects
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-10 flex gap-6 text-sm">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
              >
                GitHub <ArrowUpRight size={14} />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
              >
                LinkedIn <ArrowUpRight size={14} />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-3xl bg-ink">
            <Image
              src="/images/portrait.png"
              alt="Portrait of Muhammed Ashique K"
              fill
              priority
              sizes="(min-width: 1024px) 36vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-paper px-3 py-1.5 text-xs font-medium">
                Next.js · Python · AI/ML
              </span>
              <span className="rounded-full bg-paper px-3 py-1.5 text-xs font-medium">
                B.Voc Software Development
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}