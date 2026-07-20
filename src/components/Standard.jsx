import { Minus, Check } from 'lucide-react';
import SectionNumber from './ui/SectionNumber';
import Reveal from './ui/Reveal';
import { property } from '../data/property';

/**
 * Comparison table. Sits on bone with the rows in a white card so the section
 * separates from its neighbours without needing a colour inversion.
 *
 * Copper (#C87F4C) is 2.85:1 on these surfaces and fails AA, so accent text here
 * is `accent-ink`. Copper stays for the tint behind the "here" column.
 */
export default function Standard() {
  return (
    <section id="standard" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionNumber number="05" label="The standard" />

        <h2 className="display-lg max-w-3xl text-[clamp(1.9rem,4.2vw,2.9rem)] text-ink">
          The Bangaluru Boys PG standard
        </h2>

        <p className="mt-5 max-w-measure text-[15px] leading-relaxed text-ink-muted">
          Every PG near campus will tell you it is premium. Here is the difference stated
          as operations, so you can check it on your tour.
        </p>

        <Reveal className="mt-12 overflow-hidden rounded-md border border-hairline bg-bg-elevated">
          {/* Column headers — desktop only; the mobile layout labels each cell. */}
          <div className="hidden grid-cols-[1fr_1fr_1fr] gap-6 border-b border-hairline px-6 py-4 md:grid">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              What to compare
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              Typical PG
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-ink">
              Bangaluru Boys PG
            </span>
          </div>

          <ul>
            {property.standardComparison.map((row, i) => (
              <li
                key={row.axis}
                className={`grid gap-4 px-6 py-6 md:grid-cols-[1fr_1fr_1fr] md:gap-6 ${
                  i > 0 ? 'border-t border-hairline' : ''
                }`}
              >
                <h3 className="font-display text-[17px] font-semibold tracking-[-0.01em] text-ink">
                  {row.axis}
                </h3>

                <div className="flex items-start gap-3">
                  <Minus size={15} className="mt-1 shrink-0 text-ink-soft" aria-hidden="true" />
                  <p className="text-[14px] leading-relaxed text-ink-muted">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] md:hidden">
                      Typical —{' '}
                    </span>
                    {row.typical}
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Check size={15} className="mt-1 shrink-0 text-accent-ink" aria-hidden="true" />
                  <p className="text-[14px] font-medium leading-relaxed text-ink">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-ink md:hidden">
                      Here —{' '}
                    </span>
                    {row.bangaluruBoysPG}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
