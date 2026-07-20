/**
 * Thin copper L-brackets marking the corners of an image or quote block.
 * Architectural drawing marks. Parent must be `relative`.
 * Used sparingly — once per section at most.
 */
export default function CornerBrackets({ className = '', color = 'border-accent-deep' }) {
  const base = `pointer-events-none absolute h-6 w-6 ${color}`;

  return (
    <span aria-hidden="true" className={className}>
      <span className={`${base} left-0 top-0 border-l border-t`} />
      <span className={`${base} right-0 top-0 border-r border-t`} />
      <span className={`${base} bottom-0 left-0 border-b border-l`} />
      <span className={`${base} bottom-0 right-0 border-b border-r`} />
    </span>
  );
}
