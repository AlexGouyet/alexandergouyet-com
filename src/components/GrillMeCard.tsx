import { DEFAULT_GRILL_ME, GRILL_ME_URL, type GrillMeCopy } from "@/lib/grillMe";

export function GrillMeCard({
  copy = DEFAULT_GRILL_ME,
  className = "",
}: {
  copy?: GrillMeCopy;
  className?: string;
}) {
  return (
    <aside
      aria-label="Try Xander-Grills-Me"
      className={`p-6 rounded-xl border border-[color:var(--accent)]/40 bg-[color:var(--bg-card)] flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8 ${className}`}
    >
      <div className="flex-1">
        <div className="text-xs font-mono uppercase tracking-widest text-[color:var(--accent)] mb-2">
          Xander-Grills-Me
        </div>
        <p className="text-lg font-semibold tracking-tight leading-snug text-[color:var(--fg)] mb-2">
          {copy.hook}
        </p>
        <p className="text-sm leading-relaxed text-[color:var(--fg-dim)]">{copy.line}</p>
      </div>
      <a
        href={GRILL_ME_URL}
        target="_blank"
        rel="noreferrer"
        className="shrink-0 self-start sm:self-center rounded-full px-5 py-2.5 text-sm font-semibold bg-[color:var(--accent)] text-[#0a0a0b] hover:opacity-90 transition-opacity"
      >
        Grill my idea →
      </a>
    </aside>
  );
}
