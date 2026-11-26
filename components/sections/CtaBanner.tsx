import Reveal from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/data";

export default function CtaBanner() {
  return (
    <section className="py-6 md:py-10">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <div className="rounded-3xl bg-ink px-8 py-16 text-center text-paper md:px-16 md:py-24">
            <p className="font-mono text-xs uppercase tracking-widest text-paper/60">
              Open to opportunities
            </p>
            <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-light leading-tight tracking-tight sm:text-6xl">
              Have something to build, or a project to{" "}
              <span className="font-serif italic">organise</span>?
            </h2>
            <p className="mx-auto mt-6 max-w-md text-paper/70">
              I&apos;m open to software development and project coordination
              roles.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-10 inline-flex h-12 items-center rounded-full bg-paper px-7 text-sm font-medium text-ink transition-colors duration-300 hover:bg-mist"
            >
              Email me
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}