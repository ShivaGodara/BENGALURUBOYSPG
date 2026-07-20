import LeadForm from './LeadForm';
import PropertyImage from './ui/PropertyImage';
import Reveal from './ui/Reveal';
import { property } from '../data/property';

const CHIPS = ['2-min walk to Central Campus', 'Power backup', 'Gym + gaming'];

export default function Hero() {
  const [hero, balcony, gym] = property.images;

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 lg:pb-28 lg:pt-40">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="metastrip mb-6">
            Anekal, Bangalore · Boys only · Alliance University Central Campus
          </p>

          <h1 className="display-xl max-w-5xl text-[clamp(2.5rem,7.5vw,5.25rem)] text-ink">
            Two-minute walk
            <br />
            <span className="text-accent-ink">to campus</span>
          </h1>

          <p className="mt-7 max-w-measure text-[16px] leading-relaxed text-ink-muted sm:text-[17px]">
            {property.taglineLong}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-14">
          <div>
            <LeadForm />

            <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-2">
              {CHIPS.map((chip) => (
                <li
                  key={chip}
                  className="rounded-md border border-hairline bg-bg-elevated px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted"
                >
                  {chip}
                </li>
              ))}
            </ul>
          </div>

          {/* Layered stack: one large, two smaller, overlapping. */}
          <div className="relative lg:pl-6">
            <PropertyImage
              src={hero.src}
              caption={hero.caption}
              alt={hero.alt}
              ratio={hero.ratio}
              priority
            />

            <div className="mt-4 grid grid-cols-2 gap-4 sm:-mt-14 sm:ml-auto sm:w-[78%] sm:gap-4">
              <PropertyImage
                src={balcony.src}
                caption={balcony.caption}
                alt={balcony.alt}
                ratio={balcony.ratio}
                brackets={false}
              />
              <PropertyImage
                src={gym.src}
                caption={gym.caption}
                alt={gym.alt}
                ratio={gym.ratio}
                brackets={false}
              />
            </div>

            <p className="metastrip mt-5 text-right">Anekal · Boys only</p>
          </div>
        </div>
      </div>
    </section>
  );
}
