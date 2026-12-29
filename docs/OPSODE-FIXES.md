# Opsode fixes after review

Open `docs/design-refs/opsode-fixes-mockup.jpg` first. It shows sections 1–5 below exactly as they should look. The orange labels in the corner of each section only name the section; don't build them.

## 0. Global

**Font**
- Replace Space Grotesk, Instrument Sans and Doto everywhere with **Satoshi**. The files are in `public/fonts/` (400, 500, 700, 900); load them with `next/font/local`.
- Headings: Satoshi 700, tracking -0.045em.
- Body: Satoshi 400/500.
- Numbers: Satoshi 700 with `font-variant-numeric: tabular-nums`.
- JetBrains Mono stays only for code blocks.
- Delete the Doto font and every dot-matrix style. No number anywhere is drawn with dots.

**Smooth scroll**
- Add `components/ui/smooth-scroll.tsx` (Lenis plus GSAP ScrollTrigger sync, same feel as the LeapsDev site) and mount `<SmoothScroll />` once in `app/layout.tsx`.
- `npm i lenis gsap` if they are missing.
- Set `html { scroll-padding-top }` to the header height.
- Check that the pinned horizontal story still snaps correctly.

**Favicon:** `app/favicon.ico`, `app/icon.svg` and `app/apple-icon.png` are included. Remove any old favicon references.

**One latency story**
- Everywhere says "under 500 ms".
- The sample breakdown is hear 134 + think 212 + speak 116 = **462 ms**.
- Replace every 612 / 170 / 270 / 172 / 284 / 166 figure on all pages, including /demo. Keep `// TODO confirm` next to these numbers in the content files.

## 1. Hero (new)

| Part | What it should be |
|---|---|
| Background | Cream with a soft warm glow at the bottom. No dot grid. |
| Headline | Centred, Satoshi 700, 104px desktop / 52px mobile: "Your stack. Your keys." then "Our call engine." in ember. |
| Subline | Centred, max 640px. |
| Call bar | Below the subline, an 860px-wide espresso bar, radius 24px. Left: a 76px square showing `<SignalRings>`, then "Talk to Maya" and one line under it. Middle: segmented agent switch (Clinic, Collections, Support). Right: primary "Start call". |
| Note | One small line under the bar: "No signup. Your mic is used only during the call." |
| 3D render | `public/images/hardware/base-unit.webp` large under the bar, overlapping into the next section. Slow float, and the lifted LLM cartridge rises and settles once on load. |

The hero render now appears here, so the story intro panel becomes text plus chips only. Every image still appears once.

**Remove from the hero:**
- the big console panel
- the three meters
- the agent cards
- the three stats
- the screws

**States (this is the important part):**
- **Idle (before a call):** only the ring breathes slowly, at a fixed low level of about 0.15, no simulation. Nothing else moves. No meters, no latency numbers.
- **On call (after "Start call"):** the bar expands (mockup 1b).
  - Status line "On call with Maya · 0:14" with a pulsing dot, and an "End call" button.
  - A live transcript box.
  - A small "Last reply took" panel with the ms total and a hear/think/speak bar.
  - The ring follows the voice level.
  - Until the real browser call is wired, "Start call" plays a scripted sample call: lines appear one by one in time with the ring.
  - The panel title says "Sample call" so nobody thinks it is live data.
  - The numbers shown are that sample's numbers.
- **After end:** the bar collapses back to idle.

## 2. Story outro ("Total" panel)

- Replace the dot-matrix "612 ms" with the mockup:
  - "From "hello" to an answer"
  - a big Satoshi number "462 ms" (ms in signal)
  - a full-width stacked bar: Hearing · your STT 134 | Thinking · your model 212 | Speaking · your voice 116
  - the button on the right
- **Fix the overlap.** The progress chips live in their own reserved strip at the bottom of the pinned section, 120px tall with a hairline above. Every panel gets padding-bottom of at least that strip's height plus 48px, so no text ever sits under the chips. Check every panel at 1440×800, 1440×900, 1280×720 and 390.

## 3. Signal line (replaces the plain orange numbers band)

- Full-bleed signal orange, about 620px tall.
- One espresso waveform line runs across the full width.
- The four stats hang on the line at markers, alternating above and below, with thin leader lines:
  - "<500 ms reply time"
  - "99.9% uptime"
  - "$0.04 per minute"
  - "5/5 layers on your keys"
- **Motion:** a short cream highlight (the pulse) travels left to right along the line once when the section enters. Each stat counts up when the pulse reaches its marker. After that the waveform keeps drifting slowly (phase shift).
- **Mobile:** the line runs vertically on the left and the stats stack on the right of it.
- **Reduced motion:** the final state, no pulse.

## 4. FAQ as a call (replaces the accordion)

- Left: heading "Ask it like you'd ask us.", one line, and the 6 questions as selectable pills. The selected one is espresso with a signal dot.
- Right: a sticky espresso "answer" panel with:
  - "Answering · 0:06" and a pulsing dot
  - a waveform that plays while the answer types out
  - "You asked" plus the question
  - the answer typing at about 40 characters a second, with a signal caret
  - two link chips
- Clicking another question restarts the panel.
- Keyboard and screen readers: the pills are a radiogroup and the answer region is `aria-live="polite"`. Typing is skipped with reduced motion.
- **Mobile:** the panel appears under the selected question.
- Write the 6 answers fresh, short and concrete, from facts on the site. The questions are in the mockup.

## 5. Footer

Add a "Get in touch" column with the contact details from opsode.com:
- Phone: +92 (320) 9645-119 → `tel:+923209645119`
- Email: Contact@Opsode.com → `mailto:Contact@Opsode.com`
- Address: 4CCX+FW, Railway Rd, Kasur 55050 → Google Maps link
- Bottom row: "© 2026 Opsode. All rights reserved." and Privacy · Terms.
- Logo at least 34px tall.
