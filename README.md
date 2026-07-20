# Bangaluru Boys PG

Single-page lead-generation site for Bangaluru Boys PG — a boys-only premium
residence two minutes on foot from Alliance University Central Campus, Anekal,
Bangalore.

Light theme: bone background, forest ink, copper accent. The forest footer and the
copper final CTA are the only non-light surfaces.

The site's only job is to turn a cold visitor into a WhatsApp conversation with the
on-site manager. No booking flow, no payments, no auth, no backend.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # → dist/
npm run preview  # serve the production build locally
```

**Before you deploy, work through [`PLACEHOLDERS.md`](./PLACEHOLDERS.md).** It's the
single checklist of every unfinished value. For architecture and design tokens, see
[`BUILD-GUIDE.md`](./BUILD-GUIDE.md).

---

## Stack

React 18 · Vite · TailwindCSS · Framer Motion (entrance animations only) ·
Lucide React · deployed as a static build on Vercel.

No router, no state library, no CMS. `src/data/property.js` is the CMS.

---

## Setting up the lead form (Google Sheet + Apps Script)

The form has no backend. It POSTs `FormData` to a Google Apps Script web app, which
appends a row to a Google Sheet.

Five fields only — name, WhatsApp number, what they're looking for, parent or
student, and optional notes. Move-in month and course were removed deliberately:
every extra field costs completions, and both are easier to ask on WhatsApp once
someone has replied. The notes placeholder invites them if the visitor wants to
volunteer them up front.

**1. Create the sheet.** New Google Sheet, name it e.g. `Bangaluru Boys PG — Leads`.
Add this header row exactly:

```
Timestamp | Name | Phone | Room | Enquirer | Notes | Source
```

**2. Add the script.** Extensions → Apps Script, and replace the contents with the
whole of [`apps-script/Code.gs`](apps-script/Code.gs) from this repo.

That file is the source of truth and is reviewable in version control, but the copy
that actually *runs* is the one pasted into Apps Script — **if you edit one, edit
both.** It adds a few things over a bare `appendRow`: a honeypot check, a header row
it creates on first write, and an apostrophe prefix on the phone number so Sheets
can't reformat `+91 80881 30029` into a number and lose the `+`.

Before deploying, run `testAppend` once from the Apps Script editor. That triggers
the authorization prompt and proves the script can write to the Sheet — worth doing
while you can still see error messages directly.

**3. Deploy.** Deploy → New deployment → type **Web app**.
- Execute as: **Me**
- Who has access: **Anyone**

Both settings are required — "Anyone with Google account" will silently drop
submissions from visitors who aren't signed in.

**4. Set the URL.** Copy the `/exec` URL (not `/dev`) into the `VITE_GOOGLE_SCRIPT_URL`
environment variable — `.env.local` for local dev, and the Vercel project's
Settings → Environment Variables for production. See `.env.example`.

Vite inlines env vars at build time, so **a change to this variable needs a
redeploy** to take effect.

Sanity check: open the `/exec` URL in a browser. A JSON body means the deployment is
live and public. An HTML sign-in page means access is set to "Anyone with Google
account" and real submissions are being dropped.

**5. Add an email alert** (recommended — a lead sitting unread in a spreadsheet is a
lost lead). In the Sheet: Tools → Notification settings → Notify me immediately when
any changes are made.

### About `mode: 'no-cors'`

Apps Script doesn't return CORS headers for cross-origin POSTs, so the request is
sent in `no-cors` mode. The browser gives back an **opaque response**: we can see
that the request left, but not whether the script accepted it. A resolved promise is
the only available success signal.

Practically: **the success card can appear for a submission the Sheet never
recorded.** After every deploy, submit the form once yourself and confirm the row
lands. If you ever want a true delivery guarantee, that's the point at which this
site needs a real backend endpoint.

Note this URL is public in the client bundle — anyone can find it and POST to it.
That's an accepted trade-off for a no-backend build.

There is a honeypot field (`company`) on the form and a matching check in the script,
which stops naive bots that fill every input they find. It will not stop anyone who
looks at the bundle and crafts a POST by hand. If the Sheet starts collecting junk,
the next step is moving the endpoint behind a serverless function where a rate limit
and a shared secret are possible.

---

## Meta Pixel

Replace `PLACEHOLDER_PIXEL_ID` in `index.html`. It appears **twice** — in
`fbq('init', ...)` and in the `<noscript>` fallback image URL. Both.

Three events fire:

| Event | Type | When |
|-------|------|------|
| `PageView` | standard | page load, from `index.html` |
| `Lead` | standard | successful form submit, `{ source: 'hero-form' }` |
| `WhatsAppClick` | custom | any WhatsApp click, `{ source: <key> }` |

Every WhatsApp click routes through `openWhatsApp()` in `src/utils/whatsapp.js`, so
the event fires exactly once from exactly one place. Don't build a `wa.me` link by
hand anywhere — it'll go untracked.

Verify in Meta Events Manager → Test Events after deploying.

---

## WhatsApp number

Set it in **two** places (the util deliberately doesn't import the data file):

- `src/utils/whatsapp.js` → `WHATSAPP_NUMBER` — drives every link
- `src/data/property.js` → `whatsapp` — displayed in the footer

International format, no `+`, no spaces: `98765 43210` becomes `919876543210`.

Prepared messages live in the `waMessages` map — one per context (general, tour,
room enquiry, pricing, location, parent enquiry) so you can tell from the first
message what the person was looking at.

---

## Images

Every image slot is a labeled placeholder until a real file exists at its path.
`PropertyImage` catches the load error and renders a dark forest block with copper
corner brackets and a mono caption describing the shot. **Drop correctly-named files
into `public/images/` and they appear with no code change.**

Paths and shot briefs are listed in `PLACEHOLDERS.md` §6.

### Shoot brief

Photography is the product. Budget a half-day professional shoot before launch — no
amount of code polish rescues a premium site with mediocre images.

The light palette wants bright, airy, high-key images. Dark or moody shots will read
as holes punched in the page:

- Bright natural light through corridors, mid-morning
- Balcony in open daylight
- Gym lit by window light, not artificial low light
- Gaming lounge with the room lights on — legible, not atmospheric
- Shoot slightly over-exposed rather than under; whites should stay close to the
  bone background
- Architectural framing over staged framing. If people appear, shoot them from
  behind or in silhouette — never front-facing

### Compression

Before committing originals, run them through [Squoosh](https://squoosh.app) or
Sharp. Target 80–85% JPEG quality, AVIF where the browser matrix allows. A 4MB
hero JPEG will cost more Lighthouse points than every other optimization here
combined earns back.

```bash
# Sharp CLI example
npx sharp-cli -i ./raw/*.jpg -o ./public/images --format jpeg --quality 82
```

The hero image loads with `fetchpriority="high"` and no lazy loading; everything
else is `loading="lazy" decoding="async"`.

---

## Deploying to Vercel

```bash
npm i -g vercel
vercel
```

Framework preset: **Vite**. Build command `npm run build`, output `dist`.

`vercel.json` sets a one-year immutable cache on `/images/*` and `/assets/*`, and
rewrites all routes to `/`.

After the domain is live, update `index.html`: the canonical link, `og:url`,
`og:image`, `twitter:image`, and the JSON-LD `url` all still point at the
placeholder domain.

---

## Editing content

Almost everything is in `src/data/property.js` — rooms, amenities, FAQs, nearby
places, the comparison table, reviews, image slots. It's plain JavaScript with no
JSX, so it's editable by someone who doesn't write React.

Amenity icons are named as strings (`'Dumbbell'`) and resolved through the map in
`src/components/ui/Icon.jsx`. To add an amenity with a new icon, import it there and
add it to the `ICONS` object; unmapped names fall back to a square rather than
crashing.

See `BUILD-GUIDE.md` for the full extension guide.

---

## A note on the copy

Every specific fact on this site — two minutes on foot, four meals a day, 24/7 CCTV,
daily housekeeping, response-time SLA — is a trust-builder, and every vague
adjective is a trust-eroder. That's why the FAQ answers the awkward questions
(gaming discipline, power cuts, door lock times, refund policy) rather than avoiding
them.

That only works if the specifics are true. Before launch, read every operational
claim in `property.js` and confirm the residence will actually hold it. The design
is the promise — a site this precise about its standards is judged hard when it
misses them.
