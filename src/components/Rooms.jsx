import { MessageCircle, Check } from 'lucide-react';
import SectionNumber from './ui/SectionNumber';
import PropertyImage from './ui/PropertyImage';
import HairlineRule from './ui/HairlineRule';
import Reveal from './ui/Reveal';
import { property } from '../data/property';
import { openWhatsApp } from '../utils/whatsapp';

export default function Rooms() {
  return (
    <section id="rooms" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionNumber number="03" label="Rooms and rates" />

        <h2 className="display-lg max-w-3xl text-[clamp(1.9rem,4.2vw,2.9rem)] text-ink">
          Two rooms. Both with a balcony.
        </h2>

        <Reveal className="mt-14 grid gap-8 lg:grid-cols-2">
          {property.rooms.map((room) => (
            <article key={room.id} className="card flex flex-col overflow-hidden">
              {/* One photo across the full card width. The wide and tall crops of
                  each room are the same shot, so a two-up grid read as a duplicate. */}
              <div className="bg-hairline">
                {room.images.map((img) => (
                  <PropertyImage
                    key={img.src}
                    src={img.src}
                    caption={img.caption}
                    alt={img.alt}
                    ratio={img.ratio}
                    brackets={false}
                    className="rounded-none border-0"
                  />
                ))}
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="display-lg text-[clamp(1.4rem,2.6vw,1.75rem)] text-ink">
                    {room.name}
                  </h3>
                  <span className="metastrip shrink-0">Sleeps {room.sleeps}</span>
                </div>

                {/* Renders only once the room has actually been measured — set
                    `sqft` in property.js and the line reappears. */}
                {room.sqft && <p className="metastrip mt-3">{room.sqft}</p>}

                <HairlineRule className="my-6" />

                <ul className="grid gap-2.5">
                  {room.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[14px] text-ink-muted">
                      <Check
                        size={15}
                        className="mt-0.5 shrink-0 text-accent-ink"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => openWhatsApp(room.waKey)}
                    className="btn-solid w-full"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    Enquire about this room
                  </button>
                  <p className="mt-3 text-center text-[13px] leading-relaxed text-ink-muted">
                    Current rates and what&rsquo;s included, shared on WhatsApp.
                  </p>
                </div>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
