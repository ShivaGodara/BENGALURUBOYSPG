/**
 * Opens every major section: a mono number in copper, then a mono uppercase
 * label. `tone="dark"` for the forest footer; default is the light page.
 */
export default function SectionNumber({ number, label, tone = 'light' }) {
  const isDark = tone === 'dark';
  const numberColor = isDark ? 'text-accent' : 'text-accent-ink';
  const labelColor = isDark ? 'text-ink-inverse/60' : 'text-ink-muted';
  const ruleColor = isDark ? 'bg-hairline-dark' : 'bg-hairline';

  return (
    <div className="mb-10 flex items-center gap-4">
      <span className={`font-mono text-[13px] font-semibold tracking-[0.1em] ${numberColor}`}>
        {number}
      </span>
      <span className={`h-px w-8 ${ruleColor}`} aria-hidden="true" />
      <span
        className={`font-mono text-[11px] font-medium uppercase tracking-[0.20em] ${labelColor}`}
      >
        {label}
      </span>
    </div>
  );
}
