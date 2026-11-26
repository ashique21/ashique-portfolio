export default function TagPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-line px-3 py-1 font-mono text-xs text-charcoal">
      {children}
    </span>
  );
}