/**
 * The brand mark: a hairline copper square, then the wordmark set tight and
 * all-caps. No mascot, no illustration. Restraint is the point.
 */
export default function Wordmark({ className = '', tone = 'light' }) {
  const isDark = tone === 'dark';
  const textColor = isDark ? 'text-ink-inverse' : 'text-ink';
  const markColor = isDark ? 'border-accent' : 'border-accent-deep';

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className={`h-2.5 w-2.5 shrink-0 border ${markColor}`} aria-hidden="true" />
      <span
        className={`font-display text-[15px] font-bold uppercase leading-none tracking-[-0.02em] ${textColor}`}
      >
        Bangaluru Boys PG
      </span>
    </span>
  );
}
