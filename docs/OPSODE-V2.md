# Opsode website v2: from "template" to a product people remember

Read this whole file and open every image in `docs/design-refs/v2/` with the Read tool before changing anything. This file overrides `OPSODE-DESIGN.md` where they disagree. Colours, fonts and the hardware feel stay; layout, copy, imagery and motion change.

## 1. Why the current build reads as AI-generated

Fix every point below. Check each section against this list before you call it done.

1. **Same recipe on every section:**
   - a mono "01 · LABEL" index
   - a dot-grid background
   - a heading
   - a grid of cards

   Real product sites vary the layout from one section to the next.
2. **The same image three times.** The ring image appears in the hero, the enterprise band and the final CTA.
3. **Copy and structure of the old opsode.com.** The headline, the comparison table on the homepage and the FAQ all read like the old site. The homepage gets new copy (section 4).
4. **No imagery and no big moments.** It is all cards. There is no photography, no objects, no horizontal story, and no full-bleed scene.
5. **Static visuals.** The ring is a still image. Meters and gauges barely move.
6. **The dot-matrix font is everywhere.** It is a gimmick when overused.

## 2. Rules for v2

- **Section labels:** the mono index label ("01 · …") is gone everywhere. A section gets at most one small eyebrow in Instrument Sans, sentence case.
- **Dot grid:** used on 2 sections at most: hero and final CTA.
- **Doto (dot-matrix numerals):** only inside the hero console meters, the price numbers and the step numbers of the horizontal story.
- **Rhythm:** no two neighbouring sections share a layout or background. Use these patterns:
  - pinned horizontal scroll
  - scroll-stacked screens
  - draggable photo carousel
  - full-bleed numbers band
  - split with a large object render
  - accordion
  - full-bleed live visual
- **Images:** every image appears once on the homepage.
- **Logo:** use the original logo files from `public/images/brand/` (section 3). Delete the hand-drawn logo SVG.
- **Motion:** everything animates, and every animation must run:
  - live canvas ring
  - meters following the same voice level
  - cartridges floating and lifting
  - horizontal panels with parallax on the object
  - counters counting up
  - photos with slight parallax
  - screens stacking
  - marquee
  - buttons that press like keys

  With `prefers-reduced-motion`, show the end states without movement.

## 3. Assets in this package

| Path | What it is | Where |
|---|---|---|
| `components/brand/SignalRings.tsx` | Live animated version of the hero ring (canvas, 60 fps, pauses off-screen, reduced-motion safe). Props: `level` (0–1), `tone` (dark/light), `rings`, `inner`. | Hero console screen, final CTA (large) |
| `hooks/useSimulatedVoice.ts` | Shared speech-like level so the ring and the meters move together. Replace it with a real AnalyserNode level when the browser call is wired. | Hero |
| `public/images/brand/opsode-logo-light.svg` | Original logo, white wordmark | Nav and footer on espresso |
| `public/images/brand/opsode-logo-dark.svg` | Original logo, espresso wordmark | Light backgrounds |
| `public/images/brand/opsode-mark-light.svg` / `opsode-mark-dark.svg` | Original ring mark only | Favicon, small spots |
| `public/images/brand/icon-*.svg` | All original icons from opsode.com: layers (mic, audio, llm, sip-trunk, architecture) and industries (phone, healthcare-bag, realstate-building, ecomerce-basket, financial-service, higher-education-degree), plus badge and share | Layer lists, use-case cards, provider page |
| `public/images/hardware/base-unit.webp` | 3D render, transparent: the Opsode base with 5 cartridges, LLM lifted with an orange glow | Horizontal story intro panel |
| `public/images/hardware/cart-sip.webp`, `cart-stt.webp`, `cart-llm.webp`, `cart-tts.webp`, `cart-store.webp` | 3D renders, transparent: each layer cartridge, most with an orange "ALT" fallback cartridge behind | One per horizontal panel |
| `public/images/hardware/rack.webp` | 3D render, transparent: three Opsode server nodes with LEDs | On-prem section |
| `public/images/usecases/usecase-*.webp` | Real photos graded into the Opsode duotone (espresso → ember → cream): healthcare, collections, support, logistics, retail, insurance | Use-case carousel |
| `docs/design-refs/v2/ring-demo/index.html` | Open in a browser to see the live ring running | Reference |

**About the renders:**
- They are images. Animate them with transform only: float, lift, parallax, rotate a few degrees. Never redraw them in CSS.
- Always set width and height. Lazy-load everything below the hero.

## 4. Homepage v2: order, layout and copy

The copy below is new. Do not reuse the old opsode.com wording for these sections. Facts (prices, 99.9%) stay the same.

### 1. Hero

Keep the approved layout: text left, console right, cream with dot grid.

**Copy**
- H1: "Your stack. Your keys. **Our call engine.**" ("Our call engine." in ember)
- Subline: "Plug your own speech, model, voice and phone accounts into Opsode and run production voice agents for $0.04 a minute, in our cloud or on your servers."
- Buttons: primary "Talk to a live agent" (/demo), ghost "Get API access" (/early-access)
- Three stats under a hairline: "<500 ms" response, "5" layers you own, "$0.04" per minute

**Console**
- The screen is `<SignalRings level={level} />`, where `level` comes from `useSimulatedVoice()`. The static ring image is removed.
- The three meters (STT, LLM, TTS) light their segments from the same level: segment count = round(level × 6), each meter offset slightly.
- The ms numbers flicker within ±15 ms while level > 0.3.
- Agent picker cards switch on click. The selected card gets an inset signal border and a lit LED.

### 2. Provider marquee

Bone band, provider names scrolling slowly, pausing on hover. Label: "Works with the accounts you already pay for".

### 3. Horizontal story: "One call. Five cartridges."

This is the signature section: a pinned horizontal scroll. The concept (not the look) is from `asif-horizontal.jpg`:
- the section pins
- vertical scroll moves a track of full-height panels sideways
- a row of progress chips at the bottom shows where you are, and clicking a chip jumps to its panel

| Panel | Background | Content |
|---|---|---|
| Intro | Cream | H2 "One call. Five cartridges." Line: "Every Opsode call runs through five layers. Each one is a cartridge you choose, and you can swap it without stopping the line." Right: `base-unit.webp` large. The lifted LLM cartridge bobs up and down 10px, 3s loop. |
| 1 · Phone line | Espresso | `cart-sip.webp`. "Bring your SIP trunk. Twilio, Telnyx or your own carrier; your numbers stay yours." Small list of carriers. |
| 2 · Hearing | Cream | `cart-stt.webp`. "Speech-to-text from Deepgram, AssemblyAI or any provider you trust." A live mini waveform turning into words. |
| 3 · Thinking | Signal orange background, espresso text | `cart-llm.webp`. "Any model, from OpenAI to Anthropic to your own. Set a fallback and it switches mid-call." |
| 4 · Speaking | Espresso | `cart-tts.webp`. "Your voices from ElevenLabs, Cartesia and others." |
| 5 · Remembering | Cream | `cart-store.webp`. "Recordings and transcripts go to your own bucket. Nothing stays with us unless you want it to." |
| Outro | Espresso | Doto total "612 ms" (mark `// TODO confirm`) with the line "Hello to answer, all five layers." Button "See how BYOK works" → /byok. |

**Layout details**
- Each panel is 100vw × 100vh, with a big step number in Doto (01–05), a layer name, H3, 1–2 lines, and provider names as small chips.
- The cartridge render takes about 45% of the panel width and moves at 0.6× the scroll speed (parallax).
- Progress chips: espresso pills, the active one signal-filled.

**Build**
- Use GSAP ScrollTrigger (`pin: true`, `scrub: 1`, `snap` to panels) or a sticky container with a translateX driven by scroll progress. Pick one and make it smooth on trackpads.
- **Mobile under 768px:** no pinning. Panels become a native horizontal swipe carousel with scroll-snap, chips under it.
- **Reduced motion:** panels stack vertically.

### 4. Platform: "Build it. Call it. Measure it."

- Cream. A sticky stack of three product screens (agent builder, calls, analytics) from `public/images/product/`.
- As you scroll, each next screen slides up over the previous one, and the previous screen scales to 0.94 and darkens slightly.
- Left column: three short text blocks that highlight in sync with the screen showing. No tab switch.

### 5. Use cases: horizontal drag carousel

**Layout**
- Espresso background.
- Heading "Built for calls that matter", plus a line.
- A row of tall photo cards (4:5) using `usecase-*.webp`. The row is draggable and scrollable with the wheel and arrow buttons.

**Each card**
- Industry name.
- One two-line call snippet in a cream bubble over the photo. Examples:
  - healthcare: "I need to move Friday's appointment." → "Tuesday afternoon works. Booked."
  - collections: a payment plan
  - support: an order status
  - logistics: a delivery window
  - retail: a return
- A small waveform that animates when the card is hovered or centred.

### 6. Numbers band

Full-bleed signal-orange band with espresso text, four big counters that count up once: "<500 ms", "99.9%", "$0.04", "5 of 5 layers yours". No cards.

### 7. Pricing

- Keep the two plans and the calculator from v1, restyled.
- No section index.
- The comparison table moves to /pricing.

### 8. On-premises

- Cream split: `rack.webp` large on the left, floating 8px. The LEDs on the render get a CSS glow pulse overlay.
- Text right: "Run the whole stack on your own servers." Three facts:
  - your network
  - your keys in your KMS
  - same dashboard
- Buttons: "Talk to sales", "Enterprise overview".

### 9. FAQ

Bone background. New questions, developer-first:
- How fast can I get my first call running?
- Which providers can I plug in today?
- What exactly do I pay Opsode, and what do I pay providers?
- Can I switch providers without rebuilding the agent?
- Where do recordings and transcripts live?
- Can it run fully on-premises?

Write short, plain answers from facts on the current site. Mark anything uncertain `// TODO confirm`.

### 10. Final CTA and footer

- Full-bleed espresso with dot grid.
- `<SignalRings tone="dark" />` very large (about 900px) centred behind the heading "Hear it for yourself.", with a primary "Talk to a live agent" button.
- Footer with the original light logo.

## 5. How to work, every prompt

1. Read this file and the references. Load the `frontend-design` skill.
2. Screenshot the sections you will change at 1440 and 390 before you start.
3. Build. Screenshot again, compare with the references and the rules in §1–§2. Write down 3 things that still look templated and fix them. Repeat once.
4. Check:
   - `npm run build`, lint and typecheck pass.
   - No horizontal page scroll at 390 (the carousels scroll inside themselves).
   - axe shows no contrast violations.
   - Lighthouse performance on the homepage is 85 or more on desktop.
   - The canvas pauses off-screen.
   - Reduced motion works.
5. Do not commit, push or create branches. Do not add anything the prompt did not ask for.
