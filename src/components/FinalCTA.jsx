import { MessageCircle } from 'lucide-react';
import Reveal from './ui/Reveal';
import { openWhatsApp } from '../utils/whatsapp';
import { nextIntakeMonth } from '../utils/dates';

/**
 * Full-bleed copper. Text is forest-on-copper (5.8:1) — bone-on-copper only
 * reaches 2.85:1 and fails WCAG AA, so it is not used here.
 */
export default function FinalCTA() {
  return (
    <section className="bg-accent py-24 text-ink lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.20em] text-ink/70">
            Now taking enquiries
          </p>

          <h2 className="display-xl mt-6 max-w-4xl text-[clamp(2.2rem,6.5vw,4.5rem)] text-ink">
            Move in by {nextIntakeMonth()}
          </h2>

          <p className="mt-6 max-w-measure text-[16px] leading-relaxed text-ink/80">
            Come and see it before you decide. We don&rsquo;t take a booking from anyone
            who hasn&rsquo;t walked the building, or seen it on a live video walkthrough.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => openWhatsApp('general')}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-7 py-3.5 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-inverse transition-opacity hover:opacity-90"
            >
              <MessageCircle size={15} aria-hidden="true" />
              WhatsApp us
            </button>

            <button
              type="button"
              onClick={() => openWhatsApp('tour')}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-ink/35 px-7 py-3.5 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink hover:bg-ink/10"
            >
              Book a tour
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
