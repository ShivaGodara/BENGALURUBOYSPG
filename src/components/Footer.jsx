import { Instagram, Phone, MessageCircle } from 'lucide-react';
import Wordmark from './ui/Wordmark';
import HairlineRule from './ui/HairlineRule';
import { property } from '../data/property';
import { openWhatsApp } from '../utils/whatsapp';

/**
 * The one forest surface on an otherwise light page. `on-dark` switches the
 * focus ring to the brighter copper so it stays visible here.
 */
export default function Footer() {
  const { address } = property;

  return (
    <footer className="on-dark bg-bg-dark pb-28 pt-20 text-ink-inverse md:pb-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Wordmark tone="dark" />
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-ink-inverse/70">
              Bangaluru Boys PG — for Alliance University students.
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-inverse/50">
              Address
            </p>
            <address className="mt-4 not-italic text-[14px] leading-relaxed text-ink-inverse/70">
              {address.line1}
              <br />
              {address.line2}
              <br />
              {address.line3}
              <br />
              {address.pincode}
            </address>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-inverse/50">
              Contact
            </p>
            <ul className="mt-4 grid gap-3 text-[14px] text-ink-inverse/70">
              <li>
                {/* TODO: [PLACEHOLDER PHONE] real number, in src/data/property.js */}
                <a
                  href={`tel:${property.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-accent"
                >
                  <Phone size={14} aria-hidden="true" />
                  {property.phone}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openWhatsApp('general')}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-accent"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  WhatsApp
                </button>
              </li>
              <li>
                <a
                  href={property.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-accent"
                >
                  <Instagram size={14} aria-hidden="true" />
                  {property.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <HairlineRule tone="dark" className="my-10" />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-inverse/50">
            © {new Date().getFullYear()} Bangaluru Boys PG. All rights reserved.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-inverse/50">
            Anekal · Bangalore · Boys only
          </p>
        </div>
      </div>
    </footer>
  );
}
