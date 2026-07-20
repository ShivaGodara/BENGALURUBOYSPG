import { MessageCircle, MapPin } from 'lucide-react';
import SectionNumber from './ui/SectionNumber';
import CornerBrackets from './ui/CornerBrackets';
import HairlineRule from './ui/HairlineRule';
import Reveal from './ui/Reveal';
import { property } from '../data/property';
import { openWhatsApp } from '../utils/whatsapp';

export default function Location() {
  const { address } = property;

  return (
    <section id="location" className="border-t border-hairline py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionNumber number="04" label="Location" />

        <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <Reveal>
            <div className="relative">
              <iframe
                title="Map showing Bangaluru Boys PG, beside Alliance University Central Campus, Anekal"
                src={property.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[380px] w-full rounded-md border border-hairline lg:h-[460px]"
              />
              <CornerBrackets className="absolute inset-0" />
            </div>
          </Reveal>

          <div>
            <h2 className="display-lg text-[clamp(1.9rem,4.2vw,2.9rem)] text-ink">
              Beside the campus
            </h2>

            <p className="mt-5 max-w-measure text-[15px] leading-relaxed text-ink-muted">
              The residence sits on Chandapura&ndash;Anekal Road, directly beside Alliance
              University&rsquo;s Central Campus. Two minutes on foot to the gate.
            </p>

            <HairlineRule className="my-8" />

            <p className="metastrip mb-4">Address</p>
            <address className="not-italic text-[15px] leading-relaxed text-ink">
              {address.line1}
              <br />
              {address.line2}
              <br />
              {address.line3}
              <br />
              {address.pincode}
            </address>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => openWhatsApp('location')}
                className="btn-solid"
              >
                <MessageCircle size={15} aria-hidden="true" />
                Arrange a visit
              </button>

              <a
                href={property.mapEmbedUrl.replace('&output=embed', '')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <MapPin size={15} aria-hidden="true" />
                Open in Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
