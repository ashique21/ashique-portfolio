import Image from "next/image";

export default function Home() {
  return (
    <main className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
      <div>
        <p className="font-mono text-sm text-muted">Foundation check</p>
        <h1 className="mt-4 text-6xl font-light tracking-tight md:text-7xl">
          Hi, I&apos;m <span className="font-serif italic">Muhammed</span>{" "}
          Ashique.
        </h1>
        <div className="mt-8 flex gap-3">
          <span className="rounded-full bg-ink px-5 py-2 text-sm text-paper">
            ink
          </span>
          <span className="rounded-full bg-mist px-5 py-2 text-sm">mist</span>
          <span className="rounded-full border border-line px-5 py-2 text-sm text-muted">
            muted
          </span>
        </div>
      </div>

      <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-ink">
        <Image
          src="/images/portrait.png"
          alt="Portrait of Muhammed Ashique K"
          fill
          priority
          sizes="(min-width: 768px) 40vw, 90vw"
          className="object-cover"
        />
      </div>
    </main>
  );
}