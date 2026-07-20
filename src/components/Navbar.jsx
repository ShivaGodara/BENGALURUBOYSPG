import { useEffect, useState } from 'react';
import { MessageCircle, Phone, Menu, X } from 'lucide-react';
import Wordmark from './ui/Wordmark';
import { openWhatsApp } from '../utils/whatsapp';
import { property } from '../data/property';

const TEL_HREF = `tel:${property.phone.replace(/\s/g, '')}`;

const LINKS = [
  { href: '#rooms', label: 'Rooms' },
  { href: '#amenities', label: 'Amenities' },
  { href: '#location', label: 'Location' },
  { href: '#reviews', label: 'Reviews' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? 'border-b border-hairline bg-bg/95 backdrop-blur'
          : 'border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        <a href="#top" className="shrink-0" aria-label="Bangaluru Boys PG, back to top">
          <Wordmark />
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-accent-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {/* Number spelled out where there's room; icon-only in the md–lg
              squeeze, where the nav links and WhatsApp already fill the bar. */}
          <a
            href={TEL_HREF}
            aria-label={`Call ${property.phone}`}
            className="btn-ghost hidden px-3 md:inline-flex lg:px-4"
          >
            <Phone size={15} aria-hidden="true" />
            <span className="hidden lg:inline">{property.phone}</span>
          </a>

          <button
            type="button"
            onClick={() => openWhatsApp('general')}
            className="btn-solid hidden sm:inline-flex"
          >
            <MessageCircle size={15} aria-hidden="true" />
            WhatsApp
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="rounded-md border border-hairline bg-bg-elevated p-2 text-ink md:hidden"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-nav" className="border-t border-hairline bg-bg md:hidden">
          <ul className="mx-auto max-w-7xl px-6 py-4">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-mono text-[12px] uppercase tracking-[0.18em] text-ink-muted"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="border-t border-hairline pt-3">
              <a
                href={TEL_HREF}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 py-3 font-mono text-[12px] uppercase tracking-[0.18em] text-ink"
              >
                <Phone size={14} aria-hidden="true" />
                {property.phone}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
