import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { travelPhotos, travelFacts, travelStory } from "@/lib/data";

const sizeClass = {
  large: "col-span-2 aspect-square md:row-span-2 md:aspect-auto",
  wide: "col-span-2 aspect-[2/1]",
  small: "aspect-square",
};

export default function BeyondCode() {
  return (
    <section className="bg-mist py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            Beyond development
          </p>
          <h2 className="mt-4 text-3xl font-light leading-tight tracking-tight sm:text-4xl">
            Beyond the <span className="font-serif italic">code</span>.
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            Six trips I planned and coordinated across the Himalayas, from
            budgets and bookings to rerouting when plans fall apart.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {travelPhotos.map((photo, index) => (
            <Reveal
              key={photo.src}
              delay={index * 0.08}
              className={sizeClass[photo.size]}
            >
              <figure className="group relative h-full w-full overflow-hidden rounded-2xl border border-line bg-paper">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={
                    photo.size === "small"
                      ? "(min-width: 768px) 25vw, 50vw"
                      : "(min-width: 768px) 50vw, 100vw"
                  }
                  className="object-cover transition duration-700 group-hover:scale-105 [@media(hover:hover)]:grayscale [@media(hover:hover)]:group-hover:grayscale-0"
                />
                <figcaption className="absolute inset-x-3 bottom-3 transition duration-500 [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
                  <span className="inline-block rounded-full bg-paper px-3 py-1.5 text-xs font-medium">
                    {photo.caption}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-line pt-8">
            {travelFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-2xl font-light tracking-tight sm:text-3xl">
                  {fact.value}
                </dt>
                <dd className="mt-1 text-xs text-muted">{fact.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-charcoal">
            {travelStory}
          </p>
        </Reveal>
      </div>
    </section>
  );
}