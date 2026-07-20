import { useState } from 'react';
import { Plus, Minus, MessageCircle } from 'lucide-react';
import SectionNumber from './ui/SectionNumber';
import Reveal from './ui/Reveal';
import { faqs } from '../data/property';
import { openWhatsApp } from '../utils/whatsapp';

function Item({ faq, index, open, onToggle }) {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <div className="border-b border-hairline">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-start justify-between gap-6 py-6 text-left"
        >
          <span className="flex gap-5">
            <span className="mt-0.5 shrink-0 font-mono text-[11px] tracking-[0.1em] text-accent-ink">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span
              className={`text-[16px] font-medium leading-snug transition-colors ${
                open ? 'text-accent-ink' : 'text-ink'
              }`}
            >
              {faq.q}
            </span>
          </span>
          <span className="mt-0.5 shrink-0 text-accent-ink" aria-hidden="true">
            {open ? <Minus size={17} /> : <Plus size={17} />}
          </span>
        </button>
      </h3>

      {open && (
        <div id={panelId} role="region" aria-labelledby={buttonId} className="pb-7 pl-0 sm:pl-10">
          <p className="max-w-measure text-[15px] leading-relaxed text-ink-muted">{faq.a}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionNumber number="07" label="Questions" />

        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="display-lg text-[clamp(1.9rem,4.2vw,2.9rem)] text-ink">
              The questions
              <br />
              parents actually ask
            </h2>

            <p className="mt-5 max-w-measure text-[15px] leading-relaxed text-ink-muted">
              Answered directly, including the awkward ones. If something here is missing,
              ask us on WhatsApp and we&rsquo;ll answer the same way.
            </p>

            <button
              type="button"
              onClick={() => openWhatsApp('parent_enquiry')}
              className="btn-ghost mt-8"
            >
              <MessageCircle size={15} aria-hidden="true" />
              Ask a question
            </button>
          </div>

          <Reveal>
            <div className="border-t border-hairline">
              {faqs.map((faq, i) => (
                <Item
                  key={faq.q}
                  faq={faq}
                  index={i}
                  open={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
