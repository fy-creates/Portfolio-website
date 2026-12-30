export default function Tag({ children }: { children: string }) {
  return <span className="inline-block border border-line px-2.5 py-1 text-xs text-muted">{children}</span>;
}
