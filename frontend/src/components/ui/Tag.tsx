export default function Tag({ children, note }: { children: string; note?: string }) {
  return (
    <span className="inline-flex items-center gap-2 border border-line px-2.5 py-1 font-mono text-xs text-fg/90">
      {children}
      {note && <span className="text-accent">· {note}</span>}
    </span>
  );
}
