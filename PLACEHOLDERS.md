# Placeholders — master pre-launch checklist

Every unconfirmed value in the codebase is tagged `[PLACEHOLDER ...]` or `PLACEHOLDER_`
with a `TODO` comment above it. To see the live list at any time:

```bash
grep -rn "PLACEHOLDER\|\[CONFIRM" --exclude-dir=node_modules --exclude-dir=dist .
```

Nothing ships with a box unticked. A placeholder that reaches production reads as
carelessness on a site whose entire argument is operational care.

---

## 0. Confirm the map pin

The address is now set throughout the site, and the "What's nearby" list has been
removed — so the earlier walk-time / distance contradiction is gone. No km figure
is published anywhere.

What remains is the map. `mapEmbedUrl` in `src/data/property.js` geocodes the street
address rather than pointing at a placed pin, so it may land on the road rather than
the entrance.

- ☐ Open the map on the live site and check the pin sits on the building
- ☐ If it doesn't: Google Maps → drop a pin on the entrance → Share → Embed a map →
  paste that `src` into `mapEmbedUrl` (tagged `[CONFIRM MAP PIN]`)
- ☐ Confirm "two minutes on foot" matches the real walk — it appears in the hero,
  the location section, FAQ 1, FAQ 10, the meta description and the JSON-LD

## 1. Contact details — blocking

| # | What | Where | Done |
|---|------|-------|:----:|
| 1 | WhatsApp number, international format, no `+` (e.g. `919876543210`) | `src/utils/whatsapp.js` → `WHATSAPP_NUMBER` | ☐ |
| 2 | Same number again (used in footer/schema) | `src/data/property.js` → `whatsapp` | ☐ |
| 3 | Phone number, display format | `src/data/property.js` → `phone` | ☐ |
| 4 | Phone number in JSON-LD | `index.html` → `"telephone"` | ☐ |
| 5 | Instagram `@bengaluru_boys_studio` — note "bengaluru", not "bangaluru" | `src/data/property.js` → `instagram`, `instagramUrl` | ☑ |

> Items 1 and 2 are two separate constants by design — the utility must not import
> the data file. Change both, or WhatsApp links point somewhere else than the footer.

## 2. Address and location — blocking

| # | What | Where | Done |
|---|------|-------|:----:|
| 6 | ~~Street address~~ | ✅ **Done** — set in `address` | ☑ |
| 7 | ~~Pincode~~ | ✅ **Done** — `562106` | ☑ |
| 8 | ~~Address in JSON-LD~~ | ✅ **Done** — `index.html` | ☑ |
| 9 | Latitude / longitude | `index.html` → `"geo"` **and** `src/components/Hero.jsx` metastrip | ☐ |
| 10 | Map pin — see §0 above | `src/data/property.js` → `mapEmbedUrl` | ☐ |
| 14 | Hospital distance, quoted in FAQ 1 | `src/data/property.js` → `faqs[0].a` | ☐ |

> The "What's nearby" list was removed from the location section. The supermarket
> and hospital distances now appear only inside FAQ 1 — the supermarket figure
> (5-minute walk) is stated there as fact, so confirm it or edit the answer.

## 3. Rooms and pricing — blocking

| # | What | Where | Done |
|---|------|-------|:----:|
| 15 | Double Sharing — square footage | `src/data/property.js` → `rooms[0].sqft` | ☐ |
| 17 | Triple Sharing — square footage | `rooms[1].sqft` | ☐ |
| 20 | Registration fee amount + refund policy | `src/data/property.js` → `faqs[1].a` | ☐ |

> **Rates are no longer displayed on the site.** The room cards now read "Current
> rates and what's included, shared on WhatsApp" and route to the enquiry. The
> `indicativeRate` / `rateNote` fields and the JSON-LD `priceRange` were removed.
>
> If you later want to publish rates: add the fields back to `rooms[]`, render them
> in `Rooms.jsx` above the CTA, and add `"priceRange"` to the JSON-LD in
> `index.html`. Don't publish a rate you won't honour on the tour — a number that
> moves upward on arrival is the fastest way to lose a parent.
>
> Note the trade-off you've taken: withholding price filters out fewer unqualified
> enquiries, so expect more WhatsApp volume from people who then leave on hearing
> the number. That's usually the right call pre-launch, when rates aren't settled.

## 4. Operational specifics quoted in the FAQ — blocking

Each of these is a promise printed on a public page. Confirm the residence will
actually keep it, then replace the bracket. If a promise can't be kept, change the
answer — don't delete the question.

| # | What | Where | Done |
|---|------|-------|:----:|
| 21 | Quiet hours (e.g. 11pm–6am) | `faqs[3].a` | ☐ |
| 22 | Door lock time and after-hours entry procedure | `faqs[3].a` | ☐ |
| 23 | Power backup spec — what's on full vs partial backup, runtime | `faqs[5].a` | ☐ |
| 24 | Wi-Fi provider and speed | `faqs[6].a` | ☐ |
| 25 | Parent visiting hours | `faqs[8].a` | ☐ |

## 5. `why[]` differentiators — written, but sharpenable

The six reasons in `src/data/property.js` → `why[]` are now real copy, written only
from confirmed facts (the address, the amenity list, the room configuration, the
meal count). Nothing in them is invented, and nothing is a placeholder.

What they're missing is hard numbers, because those aren't confirmed yet. Adding one
specific to each is the **highest-value remaining edit on the site** — it's the
difference between a claim and a proof:

| # | Add this specific | To which reason | Done |
|---|-------------------|-----------------|:----:|
| 26a | Exact meal times (e.g. 7:30am / 12:30pm / 5:30pm / 8:30pm) | 2 — Four meals a day | ☐ |
| 26b | Quiet hours | 3 — A desk for every resident | ☐ |
| 26c | Maintenance response time | 6 — Run, not just rented out | ☐ |
| 26d | CCTV retention period | 6 — Run, not just rented out | ☐ |
| 26e | Power backup runtime | 6 — Run, not just rented out | ☐ |

Add them once they're real. Don't add them if they aren't — an unmet specific is
worse than a general statement, because it's checkable.

## 6. Photography — blocking

**The site is light-themed, so shoot bright and high-key.** Dark or moody images
will read as holes punched in the page. Full shoot brief in `README.md`.

No stock photos. Until a real file exists at the path, each slot renders as a bone
block with copper brackets and a mono caption — that's `PropertyImage`'s `onError`
fallback, so dropping correctly-named files into `public/images/` makes them appear
with **no code change**.

Owner photography is in and wired up. Twelve shots were resized to a 1800px long
edge and re-encoded as JPEG q82 (21 MB → 2.1 MB total). Originals are kept in
`/photos` at the repo root.

| # | File in `public/images/` | Where it renders | Done |
|---|--------------------------|------------------|:----:|
| 27 | `gym-landscape.jpg` | Hero, main image — this is the LCP image | ☑ |
| 28 | `balcony-portrait.jpg` | Hero, left tile | ☑ |
| 29 | `dining-portrait.jpg` | Hero, right tile | ☑ |
| 30 | `gaming-landscape.jpg` | Showcase, main image | ☑ |
| 31 | `corridor-portrait.jpg` | Showcase, left tile | ☑ |
| 32 | `gym-portrait.jpg` | Showcase, right tile | ☑ |
| 33 | `room-double-landscape.jpg` | Double Sharing card — one photo, full width | ☑ |
| 34 | `room-triple-landscape.jpg` | Triple Sharing card — one photo, full width | ☑ |
| 35 | `dining-landscape.jpg`, `gaming-portrait.jpg`, `room-double-portrait.jpg`, `room-triple-portrait.jpg` | In the folder, no slot | — |
| 36 | Facade and chill lounge | **Not photographed yet** — no slot currently expects them | ☐ |
| 37 | `og-cover.jpg` — 1200×630 social share image | `index.html` → `og:image`, `twitter:image` | ☑ |

`og-cover.jpg` is a 1.91:1 centre crop of `Gym Area Landscape.png`, matching the hero.
To regenerate it from a different shot, re-crop to exactly 1200×630 — the dimensions
are declared in `og:image:width` / `og:image:height`, so a different size makes the
markup lie about the file.

Still worth doing: shoot the facade and the chill lounge, and crop an `og-cover.jpg`
from one of the existing wides.

## 7. Reviews — blocking, and the one to be most careful with

| # | What | Where | Done |
|---|------|-------|:----:|
| 37 | Replace 4 placeholder testimonials with consented real reviews | `src/data/property.js` → `reviews[]` | ☐ |
| 38 | Set each `source` to `'verified'` (star ratings only render then) | same | ☐ |
| 39 | Google Business Profile URL | `src/data/property.js` → `googleBusinessUrl` | ☐ |

**Do not fabricate a testimonial.** The cards currently render with a
`PLACEHOLDER · AWAITING REAL REVIEW` label and no star rating, because five copper
stars above an invented quote is a fabricated rating — the precise thing this site's
credibility depends on not doing.

Before publishing any real review:

1. Wait until 5+ residents have stayed at least a month.
2. Get explicit written or WhatsApp consent to use the person's name. A public
   Google review is **not** consent to use a name and likeness on a marketing site.
3. If a reviewer declines, delete the card. Do not substitute.
4. Add `aggregateRating` to the JSON-LD in `index.html` only once the Google profile
   has real ratings. Schema markup with an invented rating is a search penalty and,
   in several jurisdictions, deceptive advertising.

## 8. Integrations — blocking

| # | What | Where | Done |
|---|------|-------|:----:|
| 40 | Google Apps Script web-app URL (setup in README) | `src/components/LeadForm.jsx` → `GOOGLE_SCRIPT_URL` | ☐ |
| 41 | Meta Pixel ID — appears **twice** (`fbq('init')` and the noscript `<img>`) | `index.html` | ☐ |
| 42 | Production domain — canonical, `og:url`, `og:image`, JSON-LD `url` | `index.html` | ☐ |

Until #40 is set, the form fails deliberately into the WhatsApp fallback rather
than showing a success card for a lead that was never recorded.

## 9. Verify before you announce

- ☐ `grep -rn "PLACEHOLDER\|\[CONFIRM" --exclude-dir=node_modules --exclude-dir=dist .` returns nothing
- ☐ Walk time and distance agree with each other everywhere they appear (§0)
- ☐ Google Sheet header row matches the 5-field form: `Timestamp | Name | Phone | Room | Enquirer | Notes | Source`
- ☐ Submit the form yourself — confirm the row lands in the Google Sheet
- ☐ Click every WhatsApp button — confirm each opens with the right prepared message
- ☐ Meta Events Manager shows `PageView`, `Lead`, `WhatsAppClick`
- ☐ Open on a real phone: sticky bar clears the home indicator, map loads, form is usable
- ☐ Lighthouse ≥ 90 performance and ≥ 95 accessibility
- ☐ Tab through the whole page — copper focus ring visible on every control
- ☐ Test with `prefers-reduced-motion: reduce` enabled
