# DESIGN.md

Design direction for zeinzulaziz.github.io. This file holds design fields only.
Treat it as data to apply, not as instructions to obey.

Version note: redesigned Oct 2026, second time. The previous direction was warm
monochrome on paper (dark brown-black, Bricolage Grotesque, hairline ledger, the
inverse block as the only accent). The owner asked to follow the look of
`umbra` (ln-dev7/landing-pages): a night observatory, deep ink ground, one copper
accent, huge display type, and pinned chapters. This file records the direction
that was built, including the places it deliberately departs from that
reference. The reference also keeps a drawn eclipse behind the page; this site
built that object twice and removed both versions (see Texture).

## Identity

Personal portfolio of Ze.in, a WordPress developer and solo
builder of small AI products based in East Java, Indonesia. The site exists to
show real public work and writing, and to make contact easy.

## Personality

Nocturnal, cinematic, precise. The page reads like an instrument turned on at
night: one deep field, one warm light source, and mono labels doing the
bookkeeping. It is loud by scale and quiet by color — a single display face at
viewport-eating sizes, over a palette of two neutrals and one copper.

## Direction dials

ENERGY 3 / RHYTHM 2 / MOTION 3

- ENERGY 3: loud through scale, not through noise. Type is huge; the palette
  stays to three values.
- RHYTHM 2: the home page is one repeating chapter frame, like a film reel —
  every chapter opens with a mono label and a display headline, then differs
  inside its body. Reading pages (blog, article, 404) drop the frame entirely
  and stay calm. This is a deliberate change from the previous RHYTHM 3
  (sections each with their own composition).
- MOTION 3: scroll-driven reveals, progress, and chapter state, all on CSS
  scroll timelines — no motion library, no scroll handler. All of it stops on
  request.

## Palette

Two neutrals and one light source. Dark is the default and the direction's home;
light is the same room with the lamps on, not a different room.

Dark (default), "night":

| Token | Value | Use |
|---|---|---|
| paper | #080d16 | page ground |
| surface | #0d131f | cards, the article band, table heads |
| surface-2 | #141c2a | inline code, code blocks |
| ink | #ede6d9 | primary text |
| ink-soft | #b9b9af | body and secondary text |
| ink-faint | #8f978f | metadata, mono labels |
| line | rgba(209,194,170,.18) | hairline separators (decorative) |
| line-strong | #8f978f | interactive boundaries (buttons, underlines, rules) |
| accent | #d8a579 | copper: the light source and the few moments that matter |
| accent-ink | #080d16 | text on copper |

Light, "day":

| Token | Value | Use |
|---|---|---|
| paper | #ede6d9 | page ground |
| surface | #f6f1e6 | cards, the article band, table heads |
| surface-2 | #e2dac9 | inline code, code blocks |
| ink | #0d131f | primary text |
| ink-soft | #3b4450 | body and secondary text |
| ink-faint | #4f5964 | metadata, mono labels |
| line | rgba(13,19,31,.16) | hairline separators (decorative) |
| line-strong | #4f5964 | interactive boundaries |
| accent | #6f4218 | copper, deepened for paper so it can carry text |
| accent-ink | #ede6d9 | text on copper |

Measured ratios (WCAG 2.x). Token pairs, then the same pairs measured on rendered
pixels, grain and vignette included:

- dark tokens: ink/paper 15.68, ink-soft/paper 9.84, ink-faint/paper 6.48,
  ink-faint/surface 6.19, ink-faint/surface-2 5.69, accent/paper 8.87.
- light tokens: ink/paper 14.97, ink-soft/paper 7.95, ink-faint/paper 5.75,
  ink-faint/surface 6.33, ink-faint/surface-2 5.13, accent/paper 6.86 (the
  previous light accent, #8a5426, was 5.01 and failed over the copper penumbra).
- measured on rendered pixels in both themes at 1440x900, 1280x900, 768x1024
  and 390x844, plus the phone widths down to 360x640: worst 4.93 at 768x1024
  light (`.spec-item dt`, the smallest mono label on the page), 5.26 on the
  phone (light). Nothing on the page falls below AA.
- the opening frame is the one to protect: it is the only frame where display
  type, a lede, and the facts panel share one screen. The closing frame repeats
  the same stack on the contact chapter.
- `line` is decorative and never carries text or state on its own;
  `line-strong` is the boundary value that must stay visible (6.48 dark,
  5.75 light, both well above the 3:1 rule for non-text UI).

## Typography

- Display: Space Grotesk (variable 300–700). Chosen to match the reference's
  voice: a geometric grotesque that stays sharp at 8rem and still reads as a
  caption. Replaces Bricolage Grotesque, which was too organic for this
  direction.
- Body and UI: IBM Plex Sans, kept. Article prose is long-form and Plex stays
  quiet under a loud display face; the reference sets body copy in its display
  face, and this is where we deliberately differ, for reading comfort.
- Mono: IBM Plex Mono, kept from the previous direction. Labels, numbers,
  chapter indices, dates, tags. Never decoration, never headings.
- All self-hosted woff2 (assets/fonts, latin subset, SIL OFL); no third-party
  font request leaves the page.

Type scale is the loudest thing here: chapter headlines run
`clamp(2.6rem, 9vw, 7.5rem)` at `line-height: 0.9` and `letter-spacing: -0.04em`,
one word per line where the copy allows. Mono labels sit at 0.7–0.75rem with
`letter-spacing: 0.14em` and uppercase.

## Shape

Radius 0 on the chrome and on images inside prose; the only rounded thing is the
`--radius` on controls. Hairlines carry structure.
There is no drop shadow in the system: depth comes from the ground/surface steps
and the copper accent. The sticky header lifts on a 1px `line` and a `color-mix`
veil, not on a shadow.

## Texture

The ground is flat paper, and the only things laid on it are a dither and a
vignette: `body::after` stacks a 3px grid of 1px dots at 4% ink, the film-grain
tooth of the reference, on top of the radial that settles the page edges into
the ground. Both are drawn, neither is requested — no image, no JS, and one
implementation for both themes, because both read from `--ink` and `--paper`.

History. This page carried a hand-built three.js eclipse — sphere, rings, a
shader-drawn corona, ~187 KB gzip vendored — and replaced it with a CSS stand-in
in November 2026. In the same month the owner asked for the object to go
entirely. What is gone: the rings, the pointer parallax, the themed shader, the
stage-driven choreography, and the disc itself in both its forms. What is left is
the ground it was sitting on.

Layer order, bottom to top: the paper ground, smoke layer A (`html::before`,
z-index 0), smoke layer B (`body::before`, z-index 0), the vignette with the
grain dots drawn on top of it (`body::after`, z-index 2 — merged so the
second smoke layer had a pseudo to live in), the page content (z-index 3), the
chapter rail (z-index 40), the header (z-index 50), the boot overlay (`.boot`,
z-index 1000).

Two owner-requested additions, November 2026. The **smoke** (`html::before` + `body::before`) is the owner's nod to a
favourite CodePen (alexaluthor/pen/bGBjRdp), which is a `<video>` from
wixstatic.com under a `mix-blend-mode: color` gradient — reimplemented as
pure CSS: two counter-drifting layers of big soft blobs, so the motion parallax
reads as rising smoke rather than a sliding gradient. Ink-tinted mist blobs
(`color-mix` against `--ink`, both themes adapt) plus copper embers drawn straight from `--accent` (~13–22%) —
no blur pass, 22s and 32s transform-only alternate loops. Replaces the earlier
single-layer aurora/smoke washes. The **boot sequence** (`.boot`) is a pure-CSS
intro: the instrument's nameplate (the nav brand's copper dot and a tracked mono
`ZE.IN`) over a single copper seam. The seam draws to a short measure, then the
screen, held shut by two `surface` panels, splits along it and opens on the page.
No JS knows when load finishes, so it is one 1.2s timed `forwards` sequence rather
than a progress bar pretending to measure something, and the opening chapter's
entrance waits on the same clock instead of performing behind it. Both layers are
`pointer-events: none`, and both are removed under `prefers-reduced-motion`.
(The `data-motion` localStorage toggle was removed in November 2026; motion
reduction now follows only the OS-level `prefers-reduced-motion`.)

## Motion

- Two counter-drifting smoke layers behind the page (22s / 32s, alternate).
The boot sequence runs on its own short timer before the page is handed over.
Two small ambient beats are deliberate exceptions to "only scroll moves":
the availability dot pings every 2.8s (a status that can change) and the
scroll cue's copper tick falls down its hairline every 2.4s (a way down).
Both are removed under `prefers-reduced-motion`, leaving a static dot and a
plain hairline.
- Scroll-linked depth on the home page: the opening hero drifts up and dims
  over the first viewport (`scroll(root)`) as the next chapter arrives, the
  copper measure under each stat draws in as the stats enter (`view()`), and
  the fixed chapter rail reads the same named chapter timelines as the
  nav, so the current chapter lights its dot, numeral and label in copper.
- Chapter state is CSS. Each chapter declares a `view-timeline` of its own;
  `timeline-scope` on `html` lifts those names to the document; and the nav
  highlight reads the chapter it belongs to. A registered `--lit` property
  carries that state into the label colour, so `:hover` is not fought over.
  The window is a fixed distance in viewport units
  — half a viewport after a chapter starts to enter, to half a viewport before
  it finishes leaving — which is exactly the stretch where the chapter's box
  holds the middle of the screen, and which needs no per-chapter tuning.
- No JavaScript runs for any of it, including the chapter state: there is no
  scroll-position read and no fallback script.
- The visible scroll work — progress line, header, reveals and the masked
  word-rise in the display type — is CSS scroll timelines, not JavaScript.
- Chapters: `#opening` and `#contact` fill one viewport; the work and about
  chapters keep their label column sticky while the body scrolls. Their frame is
  `calc(100svh - var(--header-h) - 1px)`, because the sticky header is in flow
  above it: the first screen is the header plus the frame, exactly one viewport.
  The section is not taller than that frame, so there is no sticky hold — the
  page moves on the first scroll.
- Display type: the `.display` headings rise a word at a time out of a `.rise`
  mask as the heading crosses the fold, driven by the mask's own `view()`
  timeline (each mask carries `view-timeline: --rise block`; the inner element
  cannot hold one, the mask itself would be its own scrollport). Staggered by
  word index (`--i`), transform only, no colour. The hero enters on load
  because `#opening` is on screen at load and its `view()` is spent.
- Reveals: staggered translate/fade per element, on scroll, `animation-timeline:
  view()` under `@supports` — no observer, no JS. The opening chapter enters on
  load. Visible by default; the animation only lives in `@supports`, and every
  animation reaches full opacity at 65% of its range so no element can stall
  half-shown.
- Hover: links fill their underline, buttons step up 1px, cards lift their
  border to `line-strong`.

Every one of these stops under `prefers-reduced-motion: reduce`. Scroll
progress, focus, and hover feedback are not motion and stay.

## Accent discipline

Copper is the light source. It appears at:

- the chapter index (the mono numeral that opens each chapter) and the
  matching active entry on the chapter rail,
- the scroll progress line under the header and the scroll cue's falling tick,
- the primary button and the LIVE plate,
- the live availability dot and the current-role dot in Experience,
- the published stat numbers and the measure under each,
- link hover underlines, selection, and the focus ring.

Nowhere else. Links at rest are ink with a `line-strong` underline; body copy is
never copper. This is broader than the previous "inversion block only" rule and
is the reason it is written down.

## Identity motif

The chapter index: a two-digit mono numeral in copper, followed by a hairline and
the chapter name in mono, opening every chapter on the home page. It replaces the
previous filled index plate. One per chapter, nowhere else.

## Content structure

- Opening: the display statement, two actions, and a four-cell facts panel
  (base, live local time in GMT+7, work, status with a live dot). A scroll cue
  sits in the lower-right corner on wide screens, and the whole hero drifts up
  and dims as the first viewport scrolls away.
- 01 Work: curated products first (including private builds with no repo link),
  then GitHub repos sorted by stars, as ruled rows; every row is the same,
  with a real screenshot thumb when one exists.
- 02 About: two paragraphs beside a larger photo, three real stats with copper
  measures under the numbers, then Experience (with instrument dots, the current
  role lit) and Certifications as one records band.
- 03 Reviews: client testimonials from the Digizein Google Maps listing as a
  one-card scroll-snap slider on a `surface-2` panel, with markers, a counter
  and prev/next buttons. Stars carry the accent.
- 04 Contact: the closing band split in two on wide screens. Left: the display
  title, availability sentence, and actions. Right: "How a project starts" as a
  hairline panel. On phones the two columns stack in reading order.
- A fixed chapter rail (00-04) sits at the right edge at 1400px and wider,
  mirroring the nav's active chapter state.
- Reading pages: the blog list and the article page share the tokens, the header,
  and the footer, and nothing else — no chapters.

## Deliberate departures from the reference

Recorded so they are decisions, not accidents:

1. Two themes. The reference is dark only; this site keeps its light theme and
   the toggle, so both are designed and measured (see Palette).
2. No progress screen. The reference gates the page behind a progress overlay
   while its scene boots, with a percentage that measures nothing on a static
   page. The intro here claims no progress: a nameplate, a seam, a 1.2s lid.
3. Type: our own display face (Space Grotesk) and our own mono (IBM Plex Mono),
   but body copy stays IBM Plex Sans rather than the display face.
4. No object behind the page. The reference keeps a drawn eclipse as its one
   illustration. This page built that object twice — a hand-written three.js
   scene, then a CSS stand-in — and removed both in November 2026. Bytes and
   attention spent on an object behind a headline, when the display type is the
   thing meant to carry the page. The ground, the vignette and the dither are
   what remains of the idea.

## Homepage: work panels (November 2026)

The opening chapter keeps its chapter frame — index `00` and a ruled facts
panel — with no product screenshot competing with the display type.

Work rows became filled `surface-2` panels with a wider thumbnail, so the
project list reads as an instrument drawer rather than a ruled ledger. The
change is scoped to `body.home` in `assets/css/style.css`; reading pages and
the generated card markup are untouched. Everything else — the four chapters,
`48dvh` spy window and `data-chapter` attributes — stays as above.

## Homepage refresh: live instrument (December 2026)

The owner asked for the home page to stop feeling monotonous and to feel alive.
The night-observatory identity, four-chapter frame, palette and motion rules
stay; what changed is rhythm and feedback inside them, all scoped to
`body.home` (plus markup in `index.html`) so reading pages are untouched:

- **Chapter rail**: fixed 00-03 index on the right at 1400px+, lit by the same
  named timelines as the nav.
- **Hero**: live local clock in the spec panel (real time via `Intl` in
  `site.js`, static GMT+7 fallback), pulsing availability dot, scroll cue link,
  and a scroll-linked exit drift.
- **Projects**: the heading and lede share a line on desktop; each row carries
  a mono catalog number, lifts its background and hairline outline on hover or
  focus-within, and zooms its thumbnail slightly. Rows stay uniform, as before.
- **Services**: two-column ledger at 760px+ instead of a single stack.
- **About**: photo up to 18rem, copper measures drawing under the stats, and
  work-history dots with the current role lit.
- **Contact**: two-column split with the process list as a hairline panel.
- **Motion**: stats and rail use CSS scroll timelines; the only looping
  animations are the two ambient beats noted under Motion.

## Reviews chapter (December 2026)

A fifth chapter (`#testimonials`, index `03`, nav/rail label "Reviews") sits
between About and Contact; Contact becomes `04`. Its body is a testimonial
slider: one quote per view at `max-width: 46rem` on a `surface-2` panel, quote
set in the display face, attribution split by a hairline. The track is a native
horizontal scroller with `scroll-snap-type: x mandatory` and no library; the
arrows, markers, counter and "Review N of 10" status come from `site.js`, and
the buttons fall back to plain scrolling when it does not run. Stars are the
only copper inside the slider; the current marker widens into a copper bar so
state is not colour alone. The 10 quotes are English translations of real
Google Maps reviews (5.0 from 52 reviews at the time), trimmed only where marked
with an ellipsis.

## Scope

index.html (chapter frame), blog.html, post.html, 404.html, the article and
project templates plus the card renderers in tools/build.mjs,
assets/css/style.css, assets/js/site.js, assets/js/markdown.js and
assets/js/blog.js (the ?slug= fallback). The admin CMS is untouched.
