import SectionNumber from './ui/SectionNumber';
import PropertyImage from './ui/PropertyImage';
import HairlineRule from './ui/HairlineRule';
import Reveal from './ui/Reveal';
import { property } from '../data/property';

export default function Showcase() {
  const gallery = property.images.slice(3);

  return (
    <section id="showcase" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionNumber number="01" label="The residence" />

        <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Reveal>
            <div className="grid gap-4">
              <PropertyImage
                src={gallery[0]?.src}
                caption={gallery[0]?.caption}
                alt={gallery[0]?.alt}
                ratio={gallery[0]?.ratio}
              />
              <div className="grid grid-cols-2 gap-4">
                <PropertyImage
                  src={gallery[1]?.src}
                  caption={gallery[1]?.caption}
                  alt={gallery[1]?.alt}
                  ratio={gallery[1]?.ratio}
                  brackets={false}
                />
                <PropertyImage
                  src={gallery[2]?.src}
                  caption={gallery[2]?.caption}
                  alt={gallery[2]?.alt}
                  ratio={gallery[2]?.ratio}
                  brackets={false}
                />
              </div>
            </div>
          </Reveal>

          <div>
            <h2 className="display-lg text-[clamp(1.9rem,4.2vw,2.9rem)] text-ink">
              Why Alliance students live here
            </h2>

            <p className="mt-5 max-w-measure text-[15px] leading-relaxed text-ink-muted">
              Everything below is a standard we hold, not a promise we market. Ask about
              any of it on your tour.
            </p>

            <div className="mt-10">
              {property.why.map((reason, i) => (
                <div key={reason.title}>
                  {i > 0 && <HairlineRule className="my-6" />}
                  <div className="flex gap-5">
                    <span className="mt-1 font-mono text-[11px] font-medium tracking-[0.1em] text-accent-ink">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-display text-[17px] font-semibold tracking-[-0.01em] text-ink">
                        {reason.title}
                      </h3>
                      <p className="mt-2 max-w-measure text-[14px] leading-relaxed text-ink-muted">
                        {reason.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
