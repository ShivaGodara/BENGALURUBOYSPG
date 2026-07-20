import { useState } from 'react';
import CornerBrackets from './CornerBrackets';

/**
 * Renders a real photo when one exists at `src`, and a labeled placeholder slot
 * when it doesn't — a dark forest block with copper corner brackets and a mono
 * caption describing what belongs there.
 *
 * That means the owner can drop correctly-named files into /public/images and
 * they appear with no code change. No stock photos, ever.
 *
 * @param {boolean} priority  true for the hero LCP image only
 */
export default function PropertyImage({
  src,
  caption,
  alt,
  ratio = '4/3',
  priority = false,
  className = '',
  brackets = true,
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-md border border-hairline bg-bg ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {!failed && src ? (
        <img
          src={src}
          alt={alt || caption || ''}
          onError={() => setFailed(true)}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchpriority={priority ? 'high' : undefined}
          className="h-full w-full object-cover"
          /* Warm pass: a touch of lift and warmth so photos sit naturally on bone
             rather than reading as dark rectangles punched into the page. */
          style={{ filter: 'saturate(0.94) contrast(1.02) brightness(1.03)' }}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-bg p-6">
          <span className="max-w-[90%] text-center font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-ink-muted sm:text-[11px]">
            [{caption || 'IMAGE SLOT'}]
          </span>
        </div>
      )}

      {brackets && <CornerBrackets className="absolute inset-0" />}
    </div>
  );
}
