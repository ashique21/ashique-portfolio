type SectionHeadingProps = {
  eyebrow: string;
  children: React.ReactNode;
};

export default function SectionHeading({ eyebrow, children }: SectionHeadingProps) {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-muted">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-4xl font-light leading-tight tracking-tight sm:text-5xl">
        {children}
      </h2>
    </div>
  );
}