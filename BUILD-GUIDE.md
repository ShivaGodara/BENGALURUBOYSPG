# Build guide

Architecture, design tokens, and how to extend this site without breaking its
visual system.

---

## Project tree

```
├── index.html                  SEO, Open Graph, JSON-LD, fonts, Meta Pixel
├── vercel.json                 cache headers + SPA rewrite
├── tailwind.config.js          the design tokens live here
├── src/
│   ├── main.jsx
│   ├── App.jsx                 section order, skip link
│   ├── index.css               CSS variables, component classes, reduced-motion
│   ├── data/
│   │   └── property.js         ← the CMS. Almost all edits happen here
│   ├── utils/
│   │   ├── whatsapp.js         WHATSAPP_NUMBER, waMessages, openWhatsApp, pixel
│   │   └── dates.js            move-in months, next intake month
│   └── components/
│       ├── Navbar.jsx          sticky, transparent → forest on scroll
│       ├── Hero.jsx            headline + lead form + layered image stack
│       ├── LeadForm.jsx        5 fields, validation, Apps Script POST, success card
│       ├── Showcase.jsx        01 · gallery + why[]
│       ├── Amenities.jsx       02 · grouped amenity grid
│       ├── Rooms.jsx           03 · double / triple sharing
│       ├── Location.jsx        04 · map + address
│       ├── Standard.jsx        05 · comparison table
│       ├── Reviews.jsx         06 · placeholder testimonials
│       ├── FAQ.jsx             07 · accordion
│       ├── FinalCTA.jsx        full-bleed copper
│       ├── Footer.jsx
│       ├── MobileCTABar.jsx    sticky, <768px only
│       └── ui/
│           ├── SectionNumber.jsx
│           ├── CornerBrackets.jsx
│           ├── HairlineRule.jsx
│           ├── Reveal.jsx
│           ├── PropertyImage.jsx
│           ├── Wordmark.jsx
│           └── Icon.jsx
```

Single page. No router, no global state, no CMS. State is local to the two
components that need it — `LeadForm` (form values) and `FAQ` (open item).

---

## Design tokens

Defined twice, deliberately: as CSS custom properties in `src/index.css` (for
inline styles and raw CSS) and as Tailwind colors in `tailwind.config.js` (for
utility classes). Change both, or they drift.

**Light theme.** Bone is dominant; forest became the ink. Only two surfaces are not
light: the forest footer and the copper final CTA.

| Token | Hex | Use |
|-------|-----|-----|
| `bg` | `#F5F2EA` | dominant background. Bone / off-white |
| `bg-elevated` | `#FFFDF8` | cards, form, and the alternating sections |
| `bg-dark` | `#0F1614` | forest. Footer only |
| `ink` | `#0F1614` | primary text |
| `ink-inverse` | `#F5F2EA` | text on the forest footer |
| `ink-muted` | `#5A625C` | secondary text |
| `ink-soft` | `#656C67` | captions, optional-field hints |
| `accent` | `#C87F4C` | copper. **Fills and tints only — never text on light** |
| `accent-ink` | `#7A4826` | all accent *text* on light surfaces |
| `accent-deep` | `#A8663A` | borders, focus ring, pressed states |
| `accent-glow` | `#E5A374` | hover on copper fills, accent text on the footer |
| `hairline` | `#DDD8CC` | borders on light |
| `hairline-dark` | `#2A312D` | borders on the forest footer |

### Contrast — measured, not assumed

Every combination in use was computed against WCAG 2.1:

| Combination | Ratio | Verdict |
|-------------|-------|---------|
| `ink` on `bg` | 16.4:1 | ✅ AAA |
| `ink` on `bg-elevated` | 18.1:1 | ✅ AAA |
| `ink-muted` on `bg` | 5.6:1 | ✅ AA |
| `ink-soft` on `bg` | 4.8:1 | ✅ AA |
| `accent-ink` on `bg` | 6.8:1 | ✅ AA |
| `ink` on `accent` (copper buttons, final CTA) | 5.8:1 | ✅ AA |
| `ink-inverse` on `bg-dark` (footer) | 16.4:1 | ✅ AAA |
| `accent` on `bg-dark` (footer hover) | 5.8:1 | ✅ AA |

Two combinations **fail and are never used**. Both are easy to reintroduce by
accident, so they're worth knowing:

- **Copper `#C87F4C` as text on bone — 2.85:1.** This is why `accent-ink` exists.
  Reaching for `text-accent` on a light surface is the single most likely
  accessibility regression in this codebase. Copper on light is for fills, tints,
  brackets, and borders only.
- **Bone on copper — 2.85:1.** Copper surfaces (final CTA, primary buttons, active
  choice chips) all carry **forest** text.

Note `ink-soft` and `ink-muted` are now close together (4.8:1 vs 5.6:1) — on the
dark theme `ink-soft` failed AA outright, so it was darkened to be usable. They read
as two weights of grey rather than a strong hierarchy; if you need a third level,
lighten toward `ink-muted` rather than adding a paler token.

Re-check with a contrast tool if you change any color.

---

## Typography

Loaded from Google Fonts with `preconnect`, in one request.

- **Display** — Space Grotesk 500/600/700. All-caps, `tracking-[-0.03em]` to
  `-0.04em` at large sizes. Utility classes: `.display-xl`, `.display-lg`.
- **Body** — Inter 400–700. Max measure `70ch` via `max-w-measure`.
- **Mono** — JetBrains Mono 400–600. Section numbers, eyebrows, spec rows, metadata
  strips, buttons.

`.eyebrow` (light surfaces) / `.eyebrow-dark` (the forest footer) and `.metastrip`
in `index.css` are the mono editorial accents. Use the class, not ad-hoc utilities,
so the tracking stays consistent — and so accent text can't drift onto plain copper.

Buttons: `.btn-solid` (forest fill — the strongest call), `.btn-primary` (copper
fill, forest text), `.btn-ghost` (outlined), `.btn-ghost-dark` (outlined, footer).

**No serif fonts. No italics.** Emphasis comes from weight, scale, and color only.
The one exception is `<address>`, which is reset with `not-italic`.

---

## Layout rules

- Sections: `py-24` mobile, `lg:py-32` desktop
- Containers: `max-w-6xl` for content sections, `max-w-7xl` for hero and full-bleed
- Cards: `rounded-md` (4px), 1px `hairline` border, **no drop shadow** — separation
  comes from the bone/white surface alternation and hairline borders
- Sections alternate `bg` (bone) and `bg-elevated` (white) to give the page rhythm
  without colour blocks. Cards invert against their section: white cards on bone,
  bone cards on white
- Section separation is a hairline border, not a shadow or gradient

Sharp corners over rounded. `rounded-md` is redefined to 4px in the Tailwind config,
so `rounded-2xl` and friends are off-system — don't reach for them.

---

## Decorative components

**`<SectionNumber number="01" label="The residence" />`** — opens every major
section. Pass `tone="dark"` on the forest footer; light is the default.

**`<CornerBrackets />`** — thin copper L-brackets, 24×24px, 1px stroke.
Architectural drawing marks. Parent must be `relative`. **Once per section, max** —
they stop reading as a considered detail the moment they're everywhere.

**`<HairlineRule />`** — 1px rule. Not centered, not diamond-tipped, no flourish.

**`<Reveal>`** — the site's only animation. `opacity 0→1`, `y 12→0`, 600ms ease-out,
fires once on scroll into view. **One per section** — wrap the section's main block,
not each child. Returns a plain element when `prefers-reduced-motion: reduce` is
set, and `index.css` zeroes all transitions and animations under the same query.

No parallax. No scroll-jacking. No stagger.

---

## Extending `property.js`

### Adding an amenity

```js
{ label: 'Reading Room', icon: 'BookOpen', group: 'In the building' }
```

Then import `BookOpen` in `src/components/ui/Icon.jsx` and add it to `ICONS`. An
unmapped name renders a square rather than crashing the page — but check the map,
because a grid of squares is a worse failure than a build error.

New group? Add the name to `amenityGroups` too; the grid renders in that order and
skips empty groups.

### Adding a room

Push an object onto `rooms[]` with `id`, `name`, `sqft`, `sleeps`, `includes[]`,
`images[]`, `waKey`. Add a matching entry to `waMessages` in
`src/utils/whatsapp.js` for the `waKey`, or the CTA silently falls back to the
general message.

Rates are deliberately not part of the room shape — the cards route to WhatsApp
instead. See `PLACEHOLDERS.md` §3 if you want to put them back.

The grid is `lg:grid-cols-2`. A third room type will want `lg:grid-cols-3`.

### Adding an FAQ

Push `{ q, a }` onto `faqs[]`. Numbering, accordion behavior, and ARIA wiring are
automatic.

Keep the tone: first person, calm, specific, no corporate evasion. The hard
questions — gaming discipline, power cuts, door lock times, refunds — are the ones
doing the conversion work. Softening or deleting them removes the reason a cautious
parent believes the rest of the page.

### The location section

Map plus address only — the "What's nearby" list and the `walkMinutes[]` data were
removed. The address is a four-line object (`line1`, `line2`, `line3`, `pincode`)
rendered in both `Location.jsx` and `Footer.jsx`; add a line to the object and both
need the extra `{address.lineN}`.

### Adding a review

See the consent checklist in the `reviews[]` comment block in `property.js`. A card
renders as a real review only when `source !== 'placeholder'`; placeholder cards
show a "awaiting real review" label and **no star rating**, because five copper
stars above an invented quote is a fabricated rating.

---

## Accessibility

- Skip link to `#main`, first in the tab order
- 2px copper focus ring on every interactive element via `:focus-visible`
- `aria-pressed` on the choice-button toggle groups in the lead form
- Real `<label>` elements — placeholders are never used as labels
- Errors wired with `aria-invalid` + `aria-describedby`; the submit failure notice
  is `role="alert"`
- FAQ accordion: `aria-expanded` / `aria-controls`, panel is a labelled `region`
- Decorative icons and rules are `aria-hidden`; the map iframe has a real `title`
- `scroll-padding-top` keeps anchor targets clear of the sticky navbar

Tab through the entire page before every deploy. It takes ninety seconds and it's
the check most likely to catch a regression.

---

## Performance

- Hero image: `fetchpriority="high"`, eager, `decoding="sync"` — it's the LCP element
- Every other image: `loading="lazy" decoding="async"`
- Map iframe: `loading="lazy"`
- One Google Fonts request, preconnected
- No image CDN, no runtime image processing — compress before committing (README)

Bundle is ~308 KB raw / ~98 KB gzipped, mostly React and Framer Motion. If that
needs to come down, Framer Motion is the thing to drop: `Reveal` is a small enough
component that an IntersectionObserver plus a CSS transition would replace it and
save roughly 40 KB gzipped.

---

## Known constraints

- **Opaque form responses.** `mode: 'no-cors'` means a resolved fetch is the only
  success signal; the success card can appear for a lead the Sheet never recorded.
  Verify against the Sheet after every deploy. See README.
- **Public endpoint.** `GOOGLE_SCRIPT_URL` ships in the client bundle and can be
  POSTed to by anyone. Accepted trade-off for a no-backend build. Add a honeypot
  field if spam starts.
- **Two sources of truth for the WhatsApp number.** `whatsapp.js` doesn't import
  `property.js` so the util stays dependency-free. Update both.
- **`dates.js` is now used in one place.** `upcomingMonths()` fed the move-in select
  that the simplified form dropped; it survives only as the helper behind
  `nextIntakeMonth()`, which the final CTA headline uses. If you re-add a move-in
  field, the helper is still there.
- **No tests.** For a static marketing page the meaningful verification is the
  manual checklist in `PLACEHOLDERS.md` §9 — form round-trip, WhatsApp links, pixel
  events, keyboard pass. Automate those first if this site ever grows.
