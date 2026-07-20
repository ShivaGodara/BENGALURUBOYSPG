import SectionNumber from './ui/SectionNumber';
import Icon from './ui/Icon';
import Reveal from './ui/Reveal';
import { property } from '../data/property';

export default function Amenities() {
  return (
    <section id="amenities" className="border-y border-hairline bg-bg-elevated py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionNumber number="02" label="Amenities" />

        <h2 className="display-lg max-w-3xl text-[clamp(1.9rem,4.2vw,2.9rem)] text-ink">
          What every resident gets
        </h2>

        <Reveal className="mt-14 grid gap-12">
          {property.amenityGroups.map((group) => {
            const items = property.amenities.filter((a) => a.group === group);
            if (items.length === 0) return null;

            return (
              <div key={group}>
                <p className="metastrip mb-5">{group}</p>

                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((a) => (
                    <li
                      key={a.label}
                      className="flex items-center gap-4 rounded-md border border-hairline bg-bg p-4 transition-colors hover:border-accent-deep/60"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent-ink">
                        <Icon name={a.icon} size={17} strokeWidth={1.7} />
                      </span>
                      <span className="text-[15px] font-medium text-ink">{a.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
