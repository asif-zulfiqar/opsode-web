# Opsode website: design brief

Read this whole file and open every image in `docs/design-refs/` with the Read tool before you build anything.

The approved homepage design is:
- `docs/design-refs/opsode-home-mockup.jpg`: full page at 1440px
- `docs/design-refs/opsode-home-mockup.html`: the same page as HTML, so you can read exact sizes, colours and spacing

Build to that design. Do not invent a different look.

## 1. Who we are designing against

Competitor homepages are in `docs/design-refs/competitors/`. The Opsode look must not resemble any of them:

| Site | What they own |
|---|---|
| Vapi | Atmospheric blurred photos, dark |
| Retell | Photography, coloured image cards |
| Bland | Warm cream, editorial serif-less type, deep maroon, benchmark charts |
| Synthflow | Pastel gradients, people photos, customer stories |
| Cartesia | Serif headlines, green, grid-lined editorial |
| Deepgram | Physical-object collage, magenta |
| ElevenLabs | Light, airy, colourful orbs |

Opsode owns **"voice hardware"**: the site looks and feels like a well-made audio instrument.
- Espresso panels with corner screws
- LED status dots
- Dials and gauges
- Dot-matrix numerals
- A patch bay where orange cables connect each layer to the customer's own provider. This visual is the BYOK story, and nobody else has it.

The logo (an orange ring with a waveform) becomes the hero visual: the signal-ring image.

Opsode must also not look like the LeapsDev site: no Inter Tight, no cobalt, no blurred atmosphere photos, no luxury monochrome.

## 2. Tokens

**Colour**

| Token | Hex | Use |
|---|---|---|
| cream | `#F4EEE3` | Main light background |
| bone | `#FBF8F2` | Raised light sections and cards |
| sand | `#E3D8C6` | Product-shot frame, slider track |
| line | `#D9CCB8` | Hairlines on light |
| cocoa | `#6B5A4E` | Body text on light (5.7:1 on cream) |
| espresso | `#1E1612` | Main dark: sections, panels, primary text on light |
| roast | `#2A201A` | Cards on dark |
| bark | `#3A2E26` | Hairlines and off states on dark |
| tan | `#A8998B` | Body text on dark (6.4:1 on espresso) |
| ember | `#C93605` | Orange TEXT on light only (4.5:1 on cream) |
| signal | `#FF5A1F` | Orange FILLS: buttons, LEDs, cables, meters, active states |
| live | `#7BD88F` | Only for "live / ready / systems normal" dots |

- On signal orange, text is always espresso (5.7:1), never white.
- On light backgrounds, orange text uses ember.

**Type**

| Role | Font | Desktop | Mobile |
|---|---|---|---|
| Display | Space Grotesk 500, tracking -0.035em | H1 74px / 0.98; H2 60px / 1.0 | H1 44px; H2 36px |
| Body | Instrument Sans 400/500/600 | 17–19px, line-height 1.6 | |
| Labels | JetBrains Mono 12px uppercase, tracking 0.06em | Section index (01 · Bring your own keys), meter labels | |
| Numerals | Doto 800 (dot matrix) | Prices, latency, uptime, step numbers | |

- Mono is for labels, latency numbers and code only.
- Doto is used only for numbers, never for words longer than a unit ("ms", "layers").

**Surfaces**
- Light cards: radius 22–24px, 1px `line` inset border, no shadow.
- Dark panels: espresso, radius 28px, 1px inner highlight `rgba(255,255,255,.06)`, large soft shadow on light backgrounds, four 10px screws in the corners.
- Background texture: a 22px dot grid (1px dots, espresso at 13% on light, cream at 7% on dark) on hero, platform, reliability and dark sections.

**Buttons**
- **Primary:** signal fill, espresso text, radius 14px (999px in the nav), 52px tall. Inset bottom edge `inset 0 -3px 0 rgba(0,0,0,.18)`, top highlight `inset 0 1px 0 rgba(255,255,255,.35)`, glow `0 10px 24px -10px rgba(255,90,31,.7)`.
  - Hover: translateY(-1px) and a stronger glow.
  - Active: translateY(1px), and the bottom edge shrinks so it feels like a physical key being pressed.
- **Dark:** espresso fill, cream text, same key edges.
- **Ghost:** 1.5px espresso border on light, `#5A4A3E` border on dark.
- **Focus-visible:** 2px offset ring in `#FFA27A`.

**Motion**
- Panels and cards fade up 16px over 500ms.
- Cables in the patch bay draw in (stroke-dashoffset) one by one.
- Meters and gauges fill from zero once, when they scroll into view.
- The hero ring image breathes slowly (scale 1 → 1.03, 6s).
- LEDs pulse softly.
- Everything stops with `prefers-reduced-motion`.

## 3. Assets

| File | Use |
|---|---|
| `public/images/brand/signal-rings-dark.webp` (2400²) | Hero console screen, enterprise band, final CTA. On dark, mask its square edge: `mask-image: radial-gradient(circle, #000 50%, transparent 70%)`. |
| `public/images/brand/signal-rings-light.webp` (2400²) | Same motif on cream, for light page heroes (inner pages). |
| `public/images/product/screen-calls.webp` | Real app screen, 3200×1760, Opsode theme: call list, waveform, transcript with tool calls, fee. |
| `public/images/product/screen-agent-builder.webp` | Real app screen, same size: system prompt, tools, provider stack, test call. |
| `public/images/product/screen-analytics.webp` | Real app screen, same size: KPIs, volume chart, why calls ended, latency by layer. |
| `public/images/product/screen-providers.webp` | Real app screen, same size: BYOK provider cards, vault, routing rules. |

- Product screens are images. Never rebuild them in JSX.
- Show them in the sand frame from the mockup: radius 32px on top, the screen bleeding off the bottom.
- Everything else (console, patch bay, meters, gauges, calculator, comparison table) is built in code as SVG or HTML, exactly like the mockup HTML, so it can animate and stay sharp.

## 4. Homepage sections (in order)

| # | Section | Background | What is in it |
|---|---|---|---|
| 1 | Nav | floating espresso pill | Logo, links, sign in, Request access |
| 2 | Hero | cream + dot grid | H1, subline, 2 buttons, 3 Doto stats; right: Live agent console (ring screen, agent picker, STT/LLM/TTS meters) |
| 3 | Provider rail | bone, hairlines | "Plug in the providers you already pay for" + provider names |
| 4 | 01 BYOK patch bay | espresso + dot grid | Heading, patch bay SVG (5 layer sockets → provider modules, dashed fallback cable), 3 facts |
| 5 | 02 Platform | cream + dot grid | Centred heading, Build/Calls/Analytics/Providers switch, product screen in sand frame |
| 6 | 03 Setup | bone | Heading, 4 step cards with Doto numbers, last card espresso |
| 7 | 04 Reliability | cream + dot grid | Big Doto 99.9%, heading; four instrument tiles with gauges |
| 8 | 05 Pricing | espresso + dot grid | Heading, Standard card, Enterprise signal card, fee calculator |
| 9 | 06 Compare | cream | Comparison table, Opsode column espresso |
| 10 | 07 Enterprise | espresso panel on cream | On-prem pitch + ring image |
| 11 | 08 FAQ | bone | Sticky heading left, accordion right |
| 12 | Final CTA + footer | espresso + dot grid | Heading, 2 buttons, ring; footer columns, "All systems normal" |

**Interactions**
- Hero console: the agent picker switches the selected LED card. The mic button links to `/demo` for now.
- Patch bay: hovering a provider module highlights its cable. On mobile it becomes a vertical list (layer → provider).
- Platform switch: crossfades the 4 screens, auto-advances every 6s until clicked.
- Calculator: a real slider from 1,000 to 200,000 minutes. Fees: Opsode $0.04, Vapi $0.05, Retell $0.055 per minute.
- FAQ: one open at a time.

## 5. Content rules

- Copy in the mockup is the draft to use. Facts must come from the current opsode.com site or the website plan: prices, plan features, the comparison table and the 99.9% uptime.
- Numbers that are illustrative must be marked with `// TODO confirm` in the content file, not shown with a disclaimer on the page. These are:
  - 12 regions, 4s interval, 1.2s trigger
  - latency figures in the console
  - the 240+ waitlist number, if it is used
- All copy lives in `content/*.ts`, never hard-coded in components.

## 6. How to work, every prompt

1. Read this file and open `opsode-home-mockup.jpg`. Load the `frontend-design` skill.
2. Build only the sections the prompt names.
3. Take Playwright screenshots of your sections at 1440 and 390. Put them next to the same part of the mockup and list every visible difference (spacing, size, colour, alignment). Fix them. Repeat once.
4. Check:
   - `npm run build`, lint and typecheck pass.
   - No horizontal scroll at 390.
   - axe shows no contrast violations.
   - Images have alt text and width/height.
   - The hero image is not lazy-loaded.
   - Reduced motion is respected.
5. Do not commit, push or create branches. Do not add anything the prompt did not ask for.
