import { useState } from 'react';
import { MessageCircle, ArrowRight, AlertCircle } from 'lucide-react';
import { openWhatsApp, trackStandardPixel } from '../utils/whatsapp';

/**
 * Deployed Apps Script web-app URL (the /exec one). Set VITE_GOOGLE_SCRIPT_URL in
 * .env.local for dev and in the Vercel project's environment variables for prod —
 * that way the endpoint can change without a code edit or redeploy of this file.
 *
 * The script itself lives in apps-script/Code.gs. Setup steps are in README.md.
 * Until this is set, submits fail into the WhatsApp fallback rather than silently
 * pretending to succeed.
 *
 * Not a secret: it ships in the client bundle either way. The env var is for
 * configurability, not privacy.
 */
export const GOOGLE_SCRIPT_URL =
  import.meta.env.VITE_GOOGLE_SCRIPT_URL || 'https://script.google.com/macros/s/AKfycbyurPIVAbnAWDB-_z1n7uQtMEdXs0xKK-eNho9PHPc95vHdUZ5pgpJWatxj38Ps8ecg/exec';

/**
 * Honeypot. Bots fill every field they find; a human never sees this one. Must
 * stay in sync with HONEYPOT_FIELD in apps-script/Code.gs.
 */
const HONEYPOT_FIELD = 'company';

const ROOM_CHOICES = ['Double Sharing', 'Triple Sharing', 'Not sure'];
const ENQUIRER_CHOICES = ['Student', 'Parent'];

const EMPTY = {
  name: '',
  phone: '+91 ',
  room: 'Not sure',
  enquirer: 'Student',
  notes: '',
  [HONEYPOT_FIELD]: '',
};

function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please tell us your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'That looks too short.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (!digits) {
    errors.phone = 'We need a number to reply on.';
  } else if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Enter a valid number with country code.';
  }

  return errors;
}

/** Choice buttons — a real toggle group, keyboard-focusable, aria-pressed. */
function ChoiceRow({ legend, name, options, value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-2.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
        {legend}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = value === opt;
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(name, opt)}
              className={`rounded-md border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                active
                  ? 'border-accent-deep bg-accent text-ink'
                  : 'border-hairline text-ink-muted hover:border-accent-deep hover:text-accent-ink'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

const fieldClass =
  'w-full rounded-md border border-hairline bg-bg-elevated px-3.5 py-3 text-[15px] text-ink placeholder:text-ink-soft focus:border-accent-deep focus:outline-none';

const labelClass =
  'mb-2.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted';

export default function LeadForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e));
  };

  const handleChange = (e) => set(e.target.name, e.target.value);

  async function handleSubmit(e) {
    e.preventDefault();

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus('sending');

    const body = new FormData();
    body.append('name', values.name.trim());
    body.append('phone', values.phone.trim());
    body.append('room', values.room);
    body.append('enquirer', values.enquirer);
    body.append('notes', values.notes.trim());
    body.append('submittedAt', new Date().toISOString());
    body.append('source', 'hero-form');
    body.append(HONEYPOT_FIELD, values[HONEYPOT_FIELD]);

    try {
      if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.startsWith('PLACEHOLDER')) {
        throw new Error('GOOGLE_SCRIPT_URL is not configured');
      }

      // no-cors: the response is opaque, so a resolved promise is the only
      // success signal available without a backend. Verify the Sheet directly.
      await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', mode: 'no-cors', body });

      trackStandardPixel('Lead', { source: 'hero-form' });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="card p-7 sm:p-8">
        <p className="eyebrow mb-4">Enquiry received</p>
        <h2 className="display-lg text-[clamp(1.6rem,3.6vw,2.1rem)] text-ink">
          Thank you. We&rsquo;ll be in touch.
        </h2>
        <p className="mt-4 max-w-measure text-[15px] leading-relaxed text-ink-muted">
          We reply within 30 minutes between 9am and 9pm IST. Outside those hours, first
          thing the next morning.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={() => openWhatsApp('general')} className="btn-primary">
            <MessageCircle size={15} aria-hidden="true" />
            WhatsApp us now
          </button>
          <a href="#rooms" className="btn-ghost">
            See the rooms
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card p-6 sm:p-8">
      {/* Honeypot. Positioned off-screen rather than display:none — some bots skip
          hidden inputs, but they fill this one. aria-hidden and tabIndex keep it
          away from screen readers and keyboard users. */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="lf-company">Company</label>
        <input
          id="lf-company"
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values[HONEYPOT_FIELD]}
          onChange={handleChange}
        />
      </div>

      <p className="eyebrow mb-2">Enquire</p>
      <h2 className="display-lg mb-2 text-[clamp(1.4rem,3vw,1.8rem)] text-ink">
        Check availability
      </h2>
      <p className="mb-7 text-[14px] leading-relaxed text-ink-muted">
        Five details, thirty seconds. We reply on WhatsApp within 30 minutes.
      </p>

      <div className="grid gap-6">
        <div>
          <label htmlFor="lf-name" className={labelClass}>
            Name
          </label>
          <input
            id="lf-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'lf-name-error' : undefined}
            className={fieldClass}
          />
          {errors.name && (
            <p
              id="lf-name-error"
              className="mt-2 font-mono text-[11px] tracking-[0.06em] text-accent-ink"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="lf-phone" className={labelClass}>
            WhatsApp number
          </label>
          <input
            id="lf-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'lf-phone-error' : 'lf-phone-hint'}
            className={fieldClass}
          />
          {errors.phone ? (
            <p
              id="lf-phone-error"
              className="mt-2 font-mono text-[11px] tracking-[0.06em] text-accent-ink"
            >
              {errors.phone}
            </p>
          ) : (
            <p
              id="lf-phone-hint"
              className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted"
            >
              +91 prefilled — replace it if you&rsquo;re outside India
            </p>
          )}
        </div>

        <ChoiceRow
          legend="What you're looking for"
          name="room"
          options={ROOM_CHOICES}
          value={values.room}
          onChange={set}
        />

        <ChoiceRow
          legend="You are a"
          name="enquirer"
          options={ENQUIRER_CHOICES}
          value={values.enquirer}
          onChange={set}
        />

        <div>
          <label htmlFor="lf-notes" className={labelClass}>
            Notes <span className="normal-case text-ink-soft">(optional)</span>
          </label>
          <textarea
            id="lf-notes"
            name="notes"
            rows={3}
            value={values.notes}
            onChange={handleChange}
            placeholder="Move-in month, course, anything you want to ask"
            className={`${fieldClass} resize-none`}
          />
        </div>

        {status === 'error' && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-md border border-accent-deep/40 bg-accent/10 p-4"
          >
            <AlertCircle
              size={16}
              className="mt-0.5 shrink-0 text-accent-ink"
              aria-hidden="true"
            />
            <p className="text-[13px] leading-relaxed text-ink-muted">
              That didn&rsquo;t send. Message us on{' '}
              <button
                type="button"
                onClick={() => openWhatsApp('general')}
                className="font-semibold text-accent-ink underline underline-offset-2"
              >
                WhatsApp
              </button>{' '}
              instead and we&rsquo;ll pick it up straight away.
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn-solid w-full py-3.5 disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending' : 'Send enquiry'}
          {status !== 'sending' && <ArrowRight size={15} aria-hidden="true" />}
        </button>
      </div>
    </form>
  );
}
