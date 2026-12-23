# motion-kit

Tested motion building blocks for landing pages. Compose these, don't hand-write
animations. Import everything from `@/components/custom/motion-kit`; it's safe from Server
Component pages (each component is its own client boundary).

## Setup (read first)

- **Under `<LandingPage>`**: nothing to do. It already provides `LazyMotion` (strict)
  and `MotionConfig reducedMotion="user"`. The kit renders `m.*` elements only, so
  strict mode is fine.
- **Pages that bypass LandingPage**: wrap the page once in `<MotionKitProvider>`.
  Without a provider, the `m.*`-based components (Stagger, Parallax, ParallaxLayers,
  ScrollZoomHero, StickyCards, Magnetic) render their static state and don't move. The
  CSS-driven ones (Reveal, SplitText, ImageReveal, Marquee, CountUp, ScrollStory,
  ImageSequence, and the product-verb primitives NotificationStream, DocumentAssemble,
  KanbanFlow, TerminalReplay, MetricShift) work with or without a provider.
- Nesting `MotionKitProvider` inside another `LazyMotion` is fine: features load into
  one global registry (they add up), and the inner provider is non-strict.

```tsx
import { MotionKitProvider } from '@/components/custom/motion-kit';
export default function Page() {
  return <MotionKitProvider>{/* sections */}</MotionKitProvider>;
}
```

Guarantees you get from every component: server HTML is the final, visible state (no
`opacity:0` in SSR, so content shows without JS); off-screen content is only hidden
after hydration, and nothing already on screen is hidden after the fact.
`prefers-reduced-motion` (or `MotionConfig reducedMotion="always"`) gives you the final
state, with no scrubbing and no loops. Only transform/opacity/clip-path/filter animate,
so none of it causes layout shift (CLS). Every component takes `className`.

## Composition rules

1. **One signature scroll moment per page, at most**: ImageSequence, ScrollZoomHero,
   ParallaxLayers, ScrollStory or StickyCards. Pick one. Ordinary businesses often
   need none.
2. **Keep entrances short and small**: 0.4–0.8s, ≤ 24px travel (the kit caps
   distances at 24px).
3. **Don't animate every element.** Reveal a section's heading group and its key visual,
   not every paragraph. About 1–3 animated things per viewport.
4. **Stagger gaps stay ≤ 0.08s** (capped), with 3–8 items per group.
5. **Text stays readable during motion.** Never scrub body copy, blur long text, or
   put text on a moving layer without contrast (add an overlay/scrim). Over a
   `GradientField`, check copy against its brightest stop and use the tokens it provides
   (see GradientField).
6. **Build mobile-first.** Scroll moments must work at 390px: use the `mobile` frame
   set, and remember that ScrollStory stacks on phones and Magnetic is off on touch.
7. **Above the fold, use `trigger="load"`** (Reveal, SplitText, ImageReveal). `view`
   triggers leave on-screen-at-load content static on purpose, to avoid a flash.
8. Luxury gets fewer, slower, larger moves (SplitText hero, ImageReveal, one scroll
   moment). Ordinary brands get Reveal/Stagger polish, a CountUp band and a Marquee
   of logos.

## Pinned sections

ConceptStory, ScrollStory, StickyCards, ScrollZoomHero and ImageSequence pin with
`position: sticky`. Sticky only works when no ancestor between the component and the
page is a scroll container, so never put one inside an ancestor with
`overflow: hidden`, `auto` or `scroll` (on either axis, `overflow-x: hidden` included):
the track keeps its scroll length but the pinned frame scrolls away, leaving a tall
empty band. To stop a horizontal bleed, use `overflow: clip` (or `overflow-x: clip`):
it clips the same way without breaking sticky.
If you do, the kit degrades instead of breaking: it renders an unpinned, fully readable
layout (ConceptStory: acts stacked beside the final stage, as with reduced motion;
ScrollStory: the stacked list at every width; StickyCards: a plain stack; ScrollZoomHero
and ImageSequence: one screen with the final media / poster), sets
`data-mk-pin="broken"` on the component's root and, in development, logs one
`console.warn` naming the offending ancestor. If you see either, fix the ancestor.

## Contrast

Every text the kit renders meets WCAG AA in its resting, final and mid-scroll states, on
the background actually painted behind it (see Surfaces), in light and
dark themes and with any brand or `tones` color (pastel accents on cream, dark greens on
dark green pages): 4.5:1 for normal text, 3:1 for large text (≥ 24px, or ≥ 18.66px bold).
Nothing in the kit dims text with opacity; de-emphasis is a color that still passes.
How it gets there, and the helpers it uses (exported, for page code too):
- `readableText(color, size?)`: text in a brand/tone color (status pills, flags, the
  CollapseTimeline total, WordRotate `color`) is that color mixed toward `--foreground`
  (40% color for `small`, 50% for `large`; less on mid-lightness surfaces, see Surfaces).
  The raw color stays on fills, borders and dots.
- `solidFill(color)` + `textOnFill(fill)`: text on a solid accent (FlowPaths hub,
  CollapseTimeline `to` segments). Mid-lightness colors (OKLCH L 0.5–0.62) are darkened
  to a fill that can carry text, and the text flips to near-white or near-black from the
  fill itself, so it passes even when `--primary-foreground` doesn't match `--primary`.
- `MUTED_TEXT`: the kit's secondary text (meta, eyebrows, captions, progress labels) is
  `--muted-foreground` pulled 25% toward `--foreground`, so it holds 4.5:1 on tinted
  chips and cards even with a borderline theme muted color.
- Inactive ScrollStory steps are mixed toward `--background` (not faded): titles and
  bodies still pass. Unlit FlowPaths nodes, unmatched MatchPairs cards and "far" chaos
  chips are quieter by glyph, border or scale, never by fading their labels.
- Colors mix with the theme tokens (`--foreground`, `--background`). A band with its own
  colors should be a `<Surface>` (below), which scopes the tokens on it.
- An explicit `onColor` (CollapseTimeline) or a color class you pass (`wordClassName`,
  `className`) is used as is: check it yourself.

### Surfaces (section bands)

A section painted differently from the page (a dark band on a light page, a cream band on
a dark page, a brand-colored band) must re-scope the theme tokens, or every token-based
text in it (`text-foreground`, `text-muted-foreground`, the kit) keeps the page's colors.
Use `Surface` for every such band:
```tsx
<Surface tone="dark" className="py-24">…</Surface>          {/* deep band from the brand hue */}
<Surface tone="light">…</Surface>                            {/* near-white band, e.g. on a dark page */}
<Surface background="#16363a" tone="dark">…</Surface>        {/* your exact band color */}
<Surface background="var(--brand-900)" as="div" id="how">…</Surface>
```
Props: `{ tone?: 'dark'|'light' (default dark); background?: any CSS color; as?
(section); id?; className?; style?; children }`. It paints `background` and sets
`--background`, `--foreground`, `--muted-foreground`, `--card`, `--card-foreground`,
`--muted`, `--border`, `--input`, `--secondary`, `--accent`, `--popover`,
`--primary-foreground` (+ `--mk-surface-bg/-fg/-muted`) for it, in CSS only, so the
server HTML is already right. A mid-lightness `background` is darkened to a fill that can
carry text (as `solidFill`). `tone="dark"` also adds the `dark` class, so `dark:`
utilities inside apply. Keep `--primary` as is, or override it on the band with `style`.
`surfaceTokens(background)` returns the same variables for a custom element.

Surface awareness (automatic safety net): every text-bearing kit component (ConceptStory,
the stage primitives, StatusFlow, CollapseTimeline, SchematicFrame, SpotlightGrid,
ScrollStory, WordRotate) measures the background actually painted behind it before the
first client paint: ancestor backgrounds composited with their alpha, gradients by every
stop (the worst one decides: a light gradient is never called "dark"), `::before` /
`::after` backdrops, absolutely positioned backdrops that cover it (`<div>`, `<img>`,
`<video>`), a `GradientField` by the darkest and brightest colors it declares it can paint
(not its base color or the current frame), and photos / video frames by their sampled darkest and lightest tones when
their pixels are readable (same origin or CORS; otherwise the opposite of the inherited
text color). The stage of ConceptStory / the product-verb primitives (`stageClassName`)
and the SchematicFrame pane (`contentClassName`) are measured on their own, so a light
gradient panel inside a dark band gets light-surface tokens. If the inherited tokens don't
reach 4.5:1 there (text or kit muted text), it sets surface-derived tokens and `color` on
its own root, keeping the author's text color (e.g. `text-white`) when it reads; when only
the raw `--muted-foreground` misses (your `text-muted-foreground` labels), it pulls that
token toward the foreground until it passes. On
mid-lightness surfaces it also lowers the share of tone color in tone text
(`--mk-tone-mix`, `--mk-tone-mix-large`) so pills, flags and totals still pass. It re-checks
on resize, theme toggle (`class`/`style`/`data-theme` on `<html>`/`<body>`) and color-scheme
changes, and does nothing when the tokens already fit. It sets `data-mk-surface="light|dark"`
on the root. `useSurface(ref)` exposes it for your own client components. It is a safety
net: a band built with raw utilities (`bg-[#16363a] text-white`) is only fixed after
hydration, while `<Surface>` is right in the server HTML. A kit component's own card
(`bg-card`) counts as its surface, so a card keeps its theme colors on any band.

### Your content on a stage (StageCard)

Labels, captions and numbers you put on a stage (a ConceptScene, a SchematicFrame, a
gradient or photo panel) go on a `StageCard`, never straight on the stage gradient or a
photo:
```tsx
<SchematicFrame title="source board" sidebar={false}>
  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
    {photos.map((p) => (
      <StageCard key={p.id}>
        <div className="aspect-square rounded-lg" style={{ background: p.swatch }} />
        <p className="mt-2 text-[13px] text-muted-foreground">{p.name}</p>
      </StageCard>
    ))}
  </div>
</SchematicFrame>
```
Props: `{ as?='div'; className?; style?; children }`. It paints the surface tokens opaquely
(`--card` over `--background`, re-derived for the stage it sits on) and measures itself,
so `text-foreground`, `text-muted-foreground` and `MUTED_TEXT` inside reach 4.5:1 at every
frame (the muted token is held at 8:1 on the card: small antialiased labels render lighter
than their CSS color). Without JS it keeps the band's own card/foreground pair, which
already read together. Rules for cards and objects you lay out yourself:
- Keep the card opaque: no `bg-card/90`, `color-mix(… transparent)` or opacity on it.
- No overlap at rest: text-bearing cards, pills and media never cover each other's text
  in the final state (grid/flex with a gap; a tilt is fine while the boxes stay apart).
  Scattered, overlapping piles are for the entrance only (as ChaosToOrder: they settle into
  a grid). In development StageCard warns in the console when a neighbour overlaps it.
- Labels ≥ 12px, at full color (no alpha); small or uppercase labels never sit on a photo,
  video frame or gradient without a card or chip.

### Transient states

What a visitor sees mid-scroll holds the same bar as the resting state:
- No kit text is ever half-transparent or blurred while scrubbing. Text enters and leaves
  by a clip-path wipe or mask roll at full color, then is `visibility: hidden`.
- ConceptScene hand-over: scroll only decides WHICH scene is shown (the switch happens at
  the hand-over point, the middle of its 60%-of-`fade` window); the wipe between the two
  then plays over time (0.45s) to its end. The incoming scene is uncovered exactly as the
  outgoing one is cut away, and a reader who stops scrolling never sees two half-cut
  scenes. A scene skipped by a fast scroll switches while hidden. Out of its window a
  scene is `visibility: hidden` (and `aria-hidden`).
- Act captions switch on the act thirds and lift into a mask above / rise from a mask
  below over the same 0.45s, never frozen half-way.
- Indicator labels wrap onto two lines above their tracks; they are never cut with an
  ellipsis. A scene's content keeps its natural height (a SchematicFrame is never squeezed
  to the stage and cut); a scene taller than the stage is scaled down to fit.
  Progress labels and inactive steps change color only between values that both pass.
- CollapseTimeline: chores, day labels, the outcome and the `to` segments are wiped (no
  fade or blur); totals roll like an odometer. Only the text-free block shells fade.
- Standalone CollapseTimeline and stage primitives given a `range` play while their top
  rises from 95% to 55% of the viewport, and resolve at the end of the page if they can't
  get that far.
- StatusFlow pills roll labels through the clipped pill (the outgoing one hides once out);
  WordRotate letters travel out of their mask (no opacity or blur); MatchPairs flags wipe in.
- Product-verb primitives (NotificationStream, DocumentAssemble, KanbanFlow,
  TerminalReplay, MetricShift) never touch opacity: rows and cards wipe in by clip-path,
  values type in by a stepped clip, counters and digits roll through a clipped window,
  strokes draw by dash offset. Elements that have not started are `visibility: hidden`.
Time-based entrances (Reveal, Stagger, SplitText, SpotlightGrid) still fade in over
0.4–0.8s once, when they enter the viewport.

Rules for page code around the kit:
1. No brand accent as text under 24px (18.66px bold) unless that exact pair passes 4.5:1.
   Otherwise use `readableText('var(--primary)')`, `text-foreground`, or put the accent
   on a fill/border. Pastel accents (`#a6e4c0`, `#b5e85e`) never pass as text on light
   backgrounds, at any size.
2. No grey text below 4.5:1: use `text-muted-foreground` only if the theme's muted passes
   on that surface, or `MUTED_TEXT`.
3. No opacity or alpha on text (`opacity-70`, `text-foreground/60`, `text-white/70`): dim
   with a color that still passes. Text over images/video needs a scrim.
4. Headline accents: `<WordRotate color="var(--primary)" />`, not
   `wordClassName="text-primary"`.
5. Text never sits under another block at rest: cards, pills and media that carry or
   cover text don't overlap in the final state.

---

## Catalog

### MotionKitProvider
Wraps a page that doesn't render through LandingPage. It provides `LazyMotion domMax` +
`MotionConfig reducedMotion="user"`.
Props: `{ children }`.
Cost: motion `domMax` (about 25 kB gz on top of the ~5 kB `m` core; it includes drag/layout for page code). Wrap
once, at the page root.

### Reveal
One block enters as it scrolls into view.
```tsx
<Reveal variant="fade-up" delay={0.1}><h2>Our atelier</h2></Reveal>
<Reveal trigger="load" variant="blur" as="p">Hero subline</Reveal>
```
Props: `variant?: 'fade-up'|'fade'|'blur'|'clip-up'|'scale'` (default fade-up),
`delay?` s, `duration?` s (0.6), `distance?` px (16, max 24), `once?` (true),
`amount?` 0–1 (0.2), `trigger?: 'view'|'load'`, `as?` (div, section, article, header,
figure, li, p, span, h1–h3), `id?`, `className?`.
Do: use it on headings, key images and CTA rows. Don't: wrap every paragraph or nest
Reveals. `blur` is costly on large areas, so keep it for text-sized blocks.
Cost: about 0 kB (CSS transitions plus one IntersectionObserver). No motion runtime.

### Stagger + StaggerItem
Items of a group enter one after another.
```tsx
<Stagger as="ul" className="grid gap-6 md:grid-cols-3">
  {items.map((i) => <StaggerItem as="li" key={i.id}>{i.title}</StaggerItem>)}
</Stagger>
```
Stagger: `stagger?` s (0.06, max 0.08), `delay?`, `duration?` (0.6), `distance?`
(16, max 24), `once?`, `amount?` (0.15), `as?: 'div'|'ul'|'ol'`, `className?`.
StaggerItem: `variant?: 'fade-up'|'fade'|'scale'`, `as?: 'div'|'li'`, `className?`.
Do: 3–8 cards, logos or list items. Items can sit at any depth under Stagger.
Don't: put more than about 8 items in a group, or use it above the fold.
Cost: motion variants (needs a provider). Items animate transform/opacity.

### SplitText
A headline whose words (or chars) rise from a mask. Plain string children only.
```tsx
<SplitText as="h1" trigger="load">Tailored in Milan since 1962</SplitText>
<SplitText as="h2" by="char" stagger={0.02}>Atelier</SplitText>
```
Props: `children: string`, `by?: 'word'|'char'`, `as?` (h1–h3, p, span, div),
`stagger?` s (0.05 word / 0.02 char), `delay?`, `duration?` (0.8), `once?`,
`amount?` (0.3), `trigger?`, `id?`, `className?`.
Screen readers read the full sentence once (sr-only); the split spans are aria-hidden.
Do: use it for one display headline per section, 12 words or fewer. Don't: use it on
body text or long lines, or use `char` on more than about 20 characters.
Cost: CSS only. One span per word/char.

### Parallax
The child drifts at `speed` while it crosses the viewport.
```tsx
<Parallax speed={0.25} scale={1.15} clip className="aspect-[4/3] rounded-3xl">
  <Image src={src} alt="…" fill className="object-cover" />
</Parallax>
```
Props: `speed?` -1..1 (0.2; travel = ±15% × speed of its height), `scale?: number | [from,
to]` (a number is a static cover scale, a tuple zooms across the scroll), `clip?`,
`aboveFold?` (set it for elements visible at load, so nothing jumps at hydration),
`className?`, `innerClassName?`.
Do: use it on one image per section. With `clip`, set `scale` ≥ 1 + 0.3 × |speed| so
the edges never show. Don't: use it on text or on many elements per screen.
Cost: one scroll listener shared by motion, compositor transforms. Needs a provider.

### ParallaxLayers
A depth hero: stacked absolute image layers separate as the page scrolls.
```tsx
<ParallaxLayers height="100svh" layers={[
  { src: sky, alt: '', depth: 0, preload: true },
  { src: mountainCutout, alt: '', depth: 0.5, className: 'object-cover object-bottom' },
  { src: modelCutout, alt: 'Model in the linen coat', depth: 1, className: 'object-contain object-bottom' },
]}>
  <div className="grid h-full place-items-center"><SplitText as="h1" trigger="load">Summer</SplitText></div>
</ParallaxLayers>
```
Layer: `{ src, alt, depth 0 (far, lags most) … 1 (moves with page), className?, preload? }`.
Props: `layers` (back to front), `aspectRatio?` ('16 / 9'), `height?` (overrides it),
`intensity?` px (160), `children?` (overlay), `className?`.
Do: make it the first section, with upper layers as transparent PNG/WebP cut-outs,
and `preload` only the LCP layer. Don't: use it mid-page, stack opaque layers, or
use more than 4 layers.
Cost: one transform per layer. Every layer image downloads, so keep them small (WebP).

### ScrollZoomHero
A pinned section: an inset rounded media grows to full-bleed while the headline lifts
away.
```tsx
<ScrollZoomHero height="220vh" media={<Image src={src} alt="…" fill className="object-cover" preload />}>
  <h1 className="text-6xl text-white">The new collection</h1>
</ScrollZoomHero>
```
Props: `media: ReactNode` (must fill its box; `<video autoPlay muted loop playsInline
className="h-full w-full object-cover">` works), `children?`, `height?` ('200vh'),
`startWidth?` 0.5–1 (0.8), `radius?` px (28), `className?`, `contentClassName?`.
Do: use a striking, high-resolution visual, and add a scrim or text shadow for the
headline. Don't: combine it with another scroll moment, or use weak or low-res media.
Reduced motion: section height is auto and the media is full-bleed from first paint.
Cost: clip-path + scale per scroll frame (GPU). Needs a provider.

### ImageReveal
An image uncovered by a clip-path wipe while it settles from a 1.15 zoom.
```tsx
<ImageReveal direction="up" className="aspect-[4/5] rounded-2xl">
  <Image src={src} alt="…" fill className="object-cover" />
</ImageReveal>
```
Props: `children` (fills the frame), `direction?: 'up'|'down'|'left'|'right'`,
`delay?`, `duration?` s (1.1), `once?`, `amount?` (0.25), `trigger?`, `className?`
(give the frame a size: an aspect ratio or height).
Do: use it on 2–4 editorial images per page. Don't: use it on every grid thumbnail
or on logos.
Cost: CSS only.

### ScrollStory
A pinned media stage plus text steps. The step at mid-screen is active and its media
cross-fades in. Below 768px it becomes a stacked list (media above each step).
```tsx
<ScrollStory steps={[
  { id: 'cut', title: 'Cut by hand', body: 'Each pattern…', media: <Image src={a} alt="…" fill className="object-cover" /> },
  { id: 'sew', title: 'Sewn in-house', body: '…', media: <Image src={b} alt="…" fill className="object-cover" /> },
]} />
```
Step: `{ id, title, body: ReactNode, media: ReactNode }`. Props: `steps`,
`mediaSide?: 'left'|'right'`, `headingAs?: 'h2'|'h3'|'h4'`, `mobileMediaAspect?`
('4 / 3'), `renderStep?: (step, { index, active }) => ReactNode` (client components
only), `className?`, `stageClassName?`, `stepClassName?`.
Do: 3–5 steps, each with a distinct visual. Don't: more than 6 steps, or text-only
steps.
Note: each media renders twice (desktop stage + mobile inline). The hidden copy of a
lazy `<Image>` is not downloaded.
Cost: one IntersectionObserver, one re-render per step change, CSS cross-fade.

### StickyCards
Cards pin and stack. Each covered card scales down slightly.
```tsx
<StickyCards top="6rem" className="mx-auto max-w-4xl">
  {cases.map((c) => <article key={c.id} className="rounded-3xl bg-card p-10 shadow-xl">…</article>)}
</StickyCards>
```
Props: `children` (one element per card), `top?` ('6rem'), `offset?` px (16),
`scaleStep?` (0.04), `gap?` ('12vh'), `className?`, `cardClassName?`.
Do: 3–5 cards with opaque backgrounds, each at most about 70vh tall. Don't: use
transparent cards or many small ones.
Reduced motion: cards still pin (that's plain scrolling) but don't scale.
Cost: one transform per card. Needs a provider.

### Marquee
An endless horizontal loop of logos or phrases (CSS keyframes, duplicated group).
```tsx
<Marquee label="As seen in" speed={40} className="py-8">
  {logos.map((l) => <Image key={l.name} src={l.src} alt={l.name} width={120} height={40} />)}
</Marquee>
```
Props: `children`, `speed?` px/s (40), `reverse?`, `pauseOnHover?` (true; also pauses
on keyboard focus), `gap?` ('3rem'), `label?` (accessible name), `className?`.
The duplicate is `aria-hidden` + `inert`. Under reduced motion it becomes a static,
centered, wrapping row.
Do: use one band of 6–15 same-height items. Don't: put essential content in it, or
show two marquees at once.
Cost: CSS only. One ResizeObserver to keep the speed constant.

### Magnetic
The wrapped CTA leans toward the pointer and springs back.
```tsx
<Magnetic><Button asChild size="lg"><Link href="/book">Book a fitting</Link></Button></Magnetic>
```
Props: `children`, `strength?` 0–1 (0.35), `max?` px (14), `className?`.
Off on touch/coarse pointers and under reduced motion.
Do: wrap the ONE primary CTA. Don't: wrap nav links, several buttons or form
controls.
Cost: two springs, only while the pointer is over it. Needs a provider.

### CountUp
A number counts up when in view. SSR shows the final value, and the width is reserved.
```tsx
<CountUp value={12500} suffix="+" />
<CountUp value={4.9} locale="fr-FR" format={{ minimumFractionDigits: 1 }} />
<CountUp value={0.98} format={{ style: 'percent' }} />
```
Props: `value`, `from?` (0), `duration?` s (1.6), `delay?`, `locale?` ('en-US'),
`format?: Intl.NumberFormatOptions` (default: as many fraction digits as `value` has),
`prefix?`, `suffix?`, `className?`.
Screen readers get the final value only.
Do: use it for 2–4 real, sourced figures. Don't: use it for prices, years or phone
numbers.
Cost: writes text directly in a rAF loop for about 1.6s, with no React re-renders.

### ImageSequence
The cinematic hero: a pinned full-viewport `<canvas>` that scrubs a frame sequence
with scroll (Apple-style).
```tsx
<ImageSequence manifest={manifest} alt="The watch assembling itself" scrollLength="300vh" scrim="left">
  <div className="grid h-full place-items-center text-white">
    <SplitText as="h1" trigger="load">Time, rebuilt</SplitText>
  </div>
</ImageSequence>
```
Manifest: `{ version: 1, frameCount, width, height, frames: string[] (absolute URLs,
in order), poster, mobile?: { frameCount, width, height, frames, poster } }`.
Props: `manifest`, `alt` (the poster's alt), `scrollLength?` ('300vh'),
`fit?: 'cover'|'contain'`, `children?: ReactNode | (progress: MotionValue<number>) =>
ReactNode` (use the render prop from a client component only), `className?`
(background shows in `contain` letterboxing), `overlayClassName?`,
`scrim?: 'none'|'left'|'bottom'|'full'` (legibility gradient between the frames and
the overlay; pick the side where the copy sits).
Behavior:
- The poster is a real `<img>` (`<picture>` with the mobile poster below 768px), with
  `fetchPriority="high"` for LCP. It's also the no-JS, reduced-motion and Save-Data
  view.
- Frames load once the section is near the viewport and the browser is idle, 6 in
  parallel, coarse-to-fine: first, last, then halving strides. Scrubbing works early
  by drawing the nearest loaded frame.
- Each frame is decoded with `img.decode()` before use. The canvas backing store
  follows `devicePixelRatio` (capped at 2) and redraws on resize.
- It draws only when the frame index changes, at most once per animation frame, and
  cleans up everything on unmount.
- There's no `crossOrigin`: `drawImage` of cross-origin images only taints the canvas,
  and the canvas never reads pixels back, so R2 needs no CORS headers. CSP
  `img-src https:` covers the requests.

Do:
- Keep frames to 90–150 per set: desktop ≤ 1600px wide, mobile ≤ 800px, as WebP/AVIF
  at about 30–80 kB each.
- Make the poster match frame 0.
- Overlay short text only, and set `scrim` to where the copy sits. Never dim the text
  itself (no overlay layer above it, no low-alpha text color): the scrim darkens the
  film, the copy stays at full brand color.
Don't:
- Use it more than once per page.
- Use frames above 1920px: decoded frames cost width × height × 4 bytes each in
  memory.
- Skip the `mobile` set.

Cost: no motion runtime (only `useScroll`). Network weight is the frames (budget
≤ 6 MB desktop / 3 MB mobile).

## Concept primitives (software and idea-led pages)

For a product that does not exist yet (a SaaS at onboarding), tell the IDEA as motion
design: the customer's messy world, what the product does to it, the outcome. Build it
from the business's own objects (bank lines, invoices, slots, parcels) and wording. Never a
fake product screen, logo, testimonial or invented metric: only numbers the founder stated.
None of these need a generated image or video.

The usual shape of a software landing:
- Hero: headline over `GradientField`, optionally one `WordRotate` keyword.
- Right after, the page's ONE scroll moment: a `ConceptStory` whose three scenes use
  `ChaosToOrder`, `MatchPairs`, `FlowPaths`, `CollapseTimeline` or `StatusFlow`,
  whichever matches what the product does — or, instead of a story, one or two
  product-verb primitives (below) picked by what the product DOES. Not every product is
  "chaos becomes a flow": a triage tool streams notifications, an OCR tool assembles a
  document, a workflow tool moves cards, an API replays a call, an optimizer shifts a
  number. Vary the `layout` between sections so two primitives never look alike.
- Features: a `SpotlightGrid` bento, one visual per card (a small `StatusFlow`, a
  `SchematicFrame`, an icon).
- Use at most one other concept primitive outside the story, standalone.

Colors: the story primitives read `--mk-accent` (default `var(--primary)`), `--mk-ok` and
`--mk-alert` (default `var(--destructive)`); pass `tones` to override. Any tone works,
pastel or dark: text never uses a raw tone (see Contrast). The surface
primitives default to `var(--primary)` and the brand tokens.

Tailwind note: in this template `inline-block` is broken (the theme's `--spacing-block`
turns it into a 1.5rem `inline-size` utility). Write `[display:inline-block]` instead.

### ConceptStory + ConceptScene
A pinned 3-act scroll: captions wipe in and out beside a sticky stage, with a 3-segment
progress bar. Acts sit on progress 0–⅓, ⅓–⅔ and ⅔–1.
```tsx
<ConceptStory
  acts={[
    { eyebrow: 'Avant', title: 'Des centaines de lignes, personne ne sait lesquelles manquent.', body: '…' },
    { eyebrow: 'Le mécanisme', title: 'Chaque mouvement trouve son écriture.', body: '…' },
    { eyebrow: 'Après', title: 'Une comptabilité à jour, chaque matin.', body: '…' },
  ]}
  stage={<>
    <ConceptScene show={[0, 0.34]}><ChaosToOrder items={lines} range={[0.04, 0.3]} /></ConceptScene>
    <ConceptScene show={[0.34, 0.67]}><MatchPairs left={bank} right={ledger} pairs={pairs} range={[0.37, 0.63]} /></ConceptScene>
    <ConceptScene show={[0.67, 1]}><FlowPaths nodes={nodes} edges={edges} range={[0.7, 0.96]} /></ConceptScene>
  </>}
/>
```
Props: `{ acts: [ConceptAct, ConceptAct, ConceptAct]; stage; scrollLength?='420vh';
mobileScrollLength?='300vh'; topOffset?='4rem'; headingAs?='h3'; stageLabel?; id?;
gutter?='clamp(1.25rem, 5vw, 3rem)'; maxWidth?='80rem'; layout?: 'split'|'full'='split';
className?; stageClassName?;
captionClassName? }`. `ConceptScene { children; show?=[0,1];
fade?=0.05; hold?=true; className? }` layers share one grid cell (directly in `stage` or
inside one wrapper element) and hand over by a short timed wipe once story progress
crosses the hand-over point.
Show windows: use contiguous windows on the act thirds, `[0, 0.34]`, `[0.34, 0.67]`,
`[0.67, 1]`, and give each primitive a `range` slightly inside its window. With the
default `hold`, the stage is never blank: a scene stays up across a gap and hands over
to the next one at the middle of the gap (or at the next `from`), with a short
wipe (see Transient states); the first scene shows from 0, the last until 1. `hold={false}` = strict
windows. The last scene (or the one whose window reaches 1) is the static, no-JS and
reduced-motion view (acts stacked, stage final).
Layout: `split` puts the captions beside the stage from 768px; `full` centers them above a
full-width stage (use it for wide scenes: KanbanFlow, a two-pane TerminalReplay, a
MetricShift band). The product-verb primitives work as scenes (they follow the story).
Width: put the story in the page's usual container (`mx-auto max-w-6xl px-6`), like any
other section. It is centered and capped at `maxWidth`, and gets an inline `gutter` only
where it reaches the screen edge: a full-bleed story (no container) still keeps its
captions off the edge, and a story inside a padded container gets no extra padding.
`gutter="0"` / `maxWidth="none"` opt out. It never adds horizontal overflow.
Stage: it hugs its tallest scene (a `stageClassName` card is not stretched to the full
screen), is vertically centered in the pinned viewport and never paints outside it;
scenes center in the stage, and a scene taller than the room left (a long timeline on
a phone) is scaled down to fit. Put the card styling on `stageClassName` or on one
wrapper per scene; don't give the stage a fixed height.
Default `range`: a primitive inside a `ConceptScene` with no `range` plays over that
scene's window, `sceneRange(show)`: from just after it starts to 20% before its end (35%
for the final scene, so the last act rests on the resolved state). This applies to
ChaosToOrder, MatchPairs, FlowPaths, StatusFlow and CollapseTimeline. A scene on
`[0, 1]` keeps `[0, 1]`, and an explicit `range` always wins.
`useConceptProgress()` returns `{ progress, act, actProgress, mode }` or `null` outside a
story; `useStageProgress(ref, { progress?, range? })` gives a custom stage element the same
progress (same default range); `useDefaultStageRange(range?)` returns that range. Do: the page's ONE scroll moment, act bodies of about 2 sentences. Don't: combine
it with ImageSequence, ScrollZoomHero, ScrollStory or StickyCards. Needs a provider.

### ChaosToOrder
12–40 domain chips start scattered, tilted and overlapping (alert items glow), then settle
in a diagonal wave into a grid; alert items turn ok as they land.
```tsx
<ChaosToOrder items={[{ label: 'VIR SEPA Dupont', meta: '12/03' }, { label: 'Écart non justifié', tone: 'alert' }]} columns={4} seed={11} />
```
Props: `{ items: { id?, label, meta?, tone?: 'neutral'|'alert'|'ok' }[]; columns?;
mobileColumns?; seed?=7; spread?=1; aspectRatio?='16 / 10'; mobileAspectRatio?='1 / 1';
size?: 'auto'|'sm'|'md'|'lg' = 'auto'; resolveAlerts?=true; tones?; label?; className?;
itemClassName?; progress?; range? }`. The list is an `aspectRatio` box (capped to the
pinned viewport): the chaos scatters over the whole box, rotations kept inside it, and
the ordered grid is centered in it (`aspectRatio="auto"` = only as tall as the grid).
`size="auto"` picks larger chips for fewer items (`lg` ≤ 9, `md` ≤ 16, else `sm`), one
step smaller when most labels are over ~16 characters and `sm` over ~24; from 768px a
chip whose column is too narrow for its size renders one step smaller. Each chip is
capped to a width that fits the typical label (longer ones truncate), the grid is
centered, and long labels get one column fewer by default. In the chaos, long chips
tilt less and a crowded box scatters them slightly smaller, so they never read as big
overlapping bars. In chips under 12rem the `meta` hides before the label truncates. Do: labels of about 20
characters or fewer, 3–5 alert items. Don't: fewer than about 8 items, or sentences in
chips.

### MatchPairs
Two columns of records; each pair leans toward its partner, a connector draws, the pair
locks with a check and a shimmer. Items with no partner end flagged with `unmatchedLabel`.
```tsx
<MatchPairs left={bank} right={ledger} pairs={[['b1', 'l3'], ['b2', 'l2']]} leftTitle="Relevé bancaire" rightTitle="Grand livre" unmatchedLabel="À justifier" />
```
Props: `{ left: { id, label, meta? }[]; right; pairs: [leftId, rightId][]; leftTitle?;
rightTitle?; unmatchedLabel?; tones?; className?; progress?; range? }`. Do: 3–7 rows per
side, a shuffled right column, 1–2 unmatched items. Don't: one-to-many relations, or more
than 8 rows.

### FlowPaths
A small graph (sources → hub → outputs). Curved edges draw layer by layer, nodes light up
when their first input arrives, then pulses travel the edges while on screen. Flows top to
bottom on phones.
```tsx
<FlowPaths nodes={[{ id: 'bank', label: 'Banques', sublabel: 'Relevés quotidiens', x: 12, y: 30 }, { id: 'engine', label: 'Moteur', x: 50, y: 50 }, { id: 'erp', label: 'ERP', x: 88, y: 50 }]} edges={[{ from: 'bank', to: 'engine' }, { from: 'engine', to: 'erp' }]} aspectRatio="16 / 8" />
```
Props: `{ nodes: { id, label, sublabel?, x, y, variant?: 'source'|'hub'|'output' }[];
edges: { from, to }[]; aspectRatio?='16 / 9'; mobileAspectRatio?; transposeOnMobile?=true;
pulses?=true; tones?; label?; className?; progress?; range? }` (`x`/`y` in 0–100 units;
`variant` is inferred from the edges when omitted). Do: 4–9 nodes in 3 layers, one hub.
Don't: dense graphs, or integrations the product doesn't have.

### CollapseTimeline
The "time saved" moment: `from` segments (days of manual work) compress into `to`
segments, the old total gets struck, the outcome appears.
```tsx
<CollapseTimeline label="Clôture mensuelle" fromTotal="5 jours" toTotal="3 heures" from={days} to={steps} outcome={<>4 jours et demi rendus à l'équipe.</>} />
```
Props: `{ from: { id?, label, caption?, items? }[]; to; fromTotal?; toTotal?; label?;
outcome?; progress?; range?; followStory?=true; compressed?=0.34; color?='var(--primary)';
onColor?; className? }`. Horizontal from `md`, vertical on phones. The resting / final
state shows solid segments filled with `solidFill(color)` and, by default, `textOnFill`
text (AA for any `color`); the total uses `readableText(color, 'large')`. An explicit
`onColor` is used as is. Standalone, it follows its own scroll.
Inside a ConceptStory it follows the story over its scene's window (see Default
`range`); `followStory={false}` goes back to its own scroll. `range` also slices an
explicit `progress`. Do: 3–7 `from` segments, 1–3 `to`, only timings the founder stated.
Don't: use it twice on a page.

### StatusFlow
Domain objects moving through the workflow's states: status pills roll like an odometer,
glyphs go ring → arc → check, a hairline rail fills. Loops gently while in view, or
follows `progress`.
```tsx
<StatusFlow title="Relevés de mars" states={['À rapprocher', 'En cours', 'Rapproché']} items={lines} />
```
Props: `{ items: { id?, label, meta? }[]; states: (string | { label, color? })[];
progress?; range?; followStory?=true; title?; caption?; interval?=0.95; stagger?=0.18;
hold?=2.8; className? }`. A state `color` tints the pill, glyph and rail; the pill text
is `readableText(color)`, so pastel states still read. Inside a ConceptStory with no `progress`, it follows the story
over its scene's window rather than looping (see Default `range`), so the act it sits in
ends on the last state. `followStory={false}` keeps the loop, and `range` also slices an
explicit `progress`.
Do: 3–6 rows, 2–4 states. Don't: a dashboard, or metrics.

### GradientField
An animated mesh/aurora background (2D canvas, about 30fps, pauses offscreen and when the
tab is hidden; static gradient in SSR and under reduced motion). Content goes in children.
```tsx
<GradientField grain dots contentClassName="mx-auto max-w-5xl px-6 py-32"><h1>…</h1></GradientField>
```
Props: `{ children?; colors?; background?; variant?: 'mesh'|'aurora'; intensity?=0.55;
speed?=1; grain?; dots?; fadeBottom?=true; copySafe?=true; className?; contentClassName? }`.
Do: one hero or closing CTA. Don't: long text on it, or another moving background on the
same screen.

Copy-safe (default): the field knows its palette, so it bounds what it can ever paint, at
every frame, in every overlap of its blobs and in its static SSR / no-JS gradient. Each
blob color is capped (mixed toward the base, hue kept) only as far as needed:
- Dark `background`: the brightest pixel stays at luminance ≤ 0.065. White text holds
  ≥ 14:1 and light grey copy of luminance ≥ 0.5 (e.g. `#b9bcb1`, `#bcbcbc`) ≥ 4.5:1, which
  covers a header nav or eyebrow laid over the field from outside it.
- Light `background`: the darkest pixel stays at luminance ≥ 0.48 (dark grey copy of
  luminance ≤ 0.064, about `#474747`, holds 4.5:1).
Dark colors on a dark base (and light ones on a light base) keep their full strength, and a
lone blob keeps its original peak whenever that peak was already safe, so the field stays
alive: bright accents become a deeper glow. The 1px `dots` grid and the `grain` overlay
(neutral grey, no luminance change) are not part of the bound.

The content layer (children) gets the theme's `--foreground`, `--card-foreground` and
`--muted-foreground` clamped for that range (dark theme: OKLCH L ≥ 0.9 / ≥ 0.82; light
theme: ≤ 0.3 / ≤ 0.4), in CSS, so the server HTML is already readable, and it is
surface-aware: kit text and your `text-foreground` / `text-muted-foreground` copy inside
read on the worst frame. The field declares its range on its root
(`data-mk-field-min` / `data-mk-field-max`, CSS vars `--mk-field-min` / `--mk-field-max`),
and every surface-aware component inside judges its text against that range, not against
the dark base color or the frame on screen. The canvas fades in over 1s; no text depends
on it (the static gradient underneath obeys the same bound). Reduced motion: one static,
capped frame. `copySafe={false}` paints the palette as given (the range is still declared).

Rules for copy over the field:
- Check copy color against the field's BRIGHTEST stop (`data-mk-field-max`, dark base) or
  darkest (`data-mk-field-min`, light base), never against its base color or a screenshot of
  one frame: the field drifts.
- Use the provided tokens (`text-foreground`, `text-muted-foreground`, `MUTED_TEXT`) for
  copy inside the field. A raw page color (`color: var(--my-grey)`, `text-[#9aa]`) is not
  re-derived: it must meet the bound above by itself (light grey ≥ luminance 0.5 on a dark
  field). Never dim it with opacity.
- Small or uppercase labels and nav over the field follow the same rule; with
  `copySafe={false}`, put them on a chip or scrim.

### SpotlightGrid + SpotlightCard
A bento grid with a cursor-following light on each card and its border (mouse only),
staggered reveal on enter.
```tsx
<SpotlightGrid><SpotlightCard span={4} icon={<Landmark />} title="Toutes vos banques" description="…" visual={<StatusFlow … />} /></SpotlightGrid>
```
Grid: `{ children; columns?=6; stagger?=0.07; radius?=340; color?; as?; className? }`.
Card: `{ span?=2; rows?=1; icon?; title?; description?; visual?; visualPosition?;
children?; as?; className?; visualClassName? }`. Do: 3–7 capability cards with their own
visual. Don't: pricing, long text, or more than once per page.

### WordRotate
One headline keyword rotating with a masked slide, width reserved for the longest word.
```tsx
<h1>Votre clôture, bouclée en <WordRotate words={['3 heures', 'une matinée']} color="var(--primary)" /></h1>
```
Props: `{ words; interval?=2.6; duration?=0.7; by?: 'char'|'word'; stagger?=0.028; align?;
srText?=words[0]; color?; className?; wordClassName? }`. `color` renders a readable
large-text derivative of the accent (≥ 3:1 at headline sizes ≥ 24px); a color class in
`wordClassName` is used as is. Do: 2–5 short words of similar length.
Don't: body copy, or more than once per screen.

### SchematicFrame
A deliberately schematic window (hairline chrome, blueprint grid, brand-tinted skeleton
bars, no data or numbers) that assembles on view, then one highlight sweeps. `children`
can host another primitive.
```tsx
<SchematicFrame title="rapprochement · mars" />
```
Props: `{ children?; title?; sidebar?; header?; sweep?; color?; className?;
contentClassName? }`. `children` are uncovered by a clip-path wipe (never faded); put your
labels on `StageCard`s (see Your content on a stage). Do: suggest that a tool exists. Don't: pass it off as a screenshot,
or use more than 1–2 per page.

## Product-verb primitives (one per thing the product does)

Five stages, each telling a different verb, each in three compositions. They share one
contract:
- `layout?: 'full' | 'split' | 'cards'` (default per primitive, below): `split` = a copy
  column beside the stage (stacked on phones), `full` = a full-width stage with the copy
  centered above, `cards` = the same story decomposed into a grid of tiles. They are
  genuinely different compositions, not the same box resized: pick the one that fits the
  section rhythm, and don't use the same layout twice in a row.
- `copy?: { eyebrow?, title, body? }` (static, full color) + `headingAs?='h3'`. Omit it to
  get the stage alone (e.g. inside your own section header or a ConceptScene).
- Plays ONCE when the stage scrolls into view (`useRevealState`, judged on the layout
  box), in about 2–5 s with 0.4–0.8 s per element and ≤ 24 px of entrance travel; or
  follows `progress` / the enclosing ConceptStory (`range`, `followStory?=true`, as the
  stage primitives). A primitive that opens the story (its `range` starts at the story's
  start) already plays its first 35% (`STORY_ENTRY_LEAD`) while the section scrolls into
  view, so the stage is never an empty card before the pin. A primitive in a later
  scene plays that first share over 0.9s the moment its scene takes the stage
  (`useSceneShown()`), so a reader who stops there never faces an empty card. `delay?` s. `tones?` (`accent`, `ok`, `alert`), `className?`,
  `stageClassName?`.
- SSR, no JS and reduced motion: the final, resolved state. Only transform, clip-path,
  stroke-dashoffset and visibility are written (straight to the DOM, cleared at the end);
  sizes are reserved, so nothing shifts. No loops. Text is AA at every frame and derives
  from the surface (`useSurface`), so they read on any `Surface` band.
- Same content rules as the concept primitives: the business's real objects and
  wording, example values only, no invented metrics, customers or logos.

### NotificationStream
Verb: triage / route / resolve. Events arrive one by one into a stack (newest on top,
pushing the others down), the stack regroups by tone (FLIP: `alert` first, then
`neutral`, then `ok`), each event gets a drawn check and its outcome pill, and the header
counter rolls up to the count before `resolutionLabel` wipes in.
```tsx
<NotificationStream title="Incoming" resolutionLabel="All triaged" items={[
  { title: 'Payment failed · Acme', meta: 'Stripe · 09:12', tone: 'alert', status: 'Escalated' },
  { title: 'Refund request #4471', meta: 'Support · 09:13', status: 'Routed to Billing' },
  { title: 'Card expiring · Lumen', meta: 'Billing · 09:13', tone: 'ok', status: 'Auto-emailed' },
]} copy={{ title: 'Every alert lands in the right hands.' }} />
```
Props: `{ items: { id?, title, meta?, tone?: 'neutral'|'alert'|'ok', status? }[]; title?;
resolutionLabel?; sort?=true; layout?='split'; … }`. `split` = a floating notification
stack beside the copy; `full` = a wide inbox table in one card; `cards` = tiles that fill
a grid in reading order, then regroup. Do: 4–7 events of the domain. Don't: more than ~8,
or a feed of invented people.

### DocumentAssemble
Verb: extract / fill / validate. A document fills itself field by field (each value types
in behind a caret while its underline draws, then a check), a rail counts the fields, and
the sheet is stamped.
```tsx
<DocumentAssemble title="Invoice F-2026-0412" subtitle="Received by email" stamp="Validated"
  stampCaption="Matched to PO-8812" fields={[
    { label: 'Supplier', value: 'Atelier Brun SARL' },
    { label: 'IBAN', value: 'FR76 3000 4000 0312 3456 7890 143', wide: true },
    { label: 'Amount', value: '€ 4,860.00' },
  ]} />
```
Props: `{ title; subtitle?; fields: { label, value, wide? }[]; stamp; stampCaption?;
color?=ok tone; layout?='split'; … }`. `split` = one sheet beside the copy; `full` = a
wide sheet, summary column with the stamp, fields in three columns; `cards` = a header
tile, one tile per field, a stamp tile. Do: 4–8 fields with real labels and example
values (invoices, KYC, contracts, claims). Don't: lorem fields or real customer data.

### KanbanFlow
Verb: move through a pipeline. Cards enter the first column one per tick and every card
advances one column per tick (a conveyor, FLIP-style: laid out in their final column and
only translated), column counters tick, cards reaching the last column get a check.
```tsx
<KanbanFlow columns={['Received', 'Checking', 'Approved', 'Paid']} cards={[
  { title: 'Invoice F-0412', meta: 'Atelier Brun' },
  { title: 'Invoice F-0415', meta: 'Kobe Tools', path: ['Received', 'Checking'] },
]} />
```
Props: `{ columns: (string | { id, label })[]; cards: { id?, title, meta?, path? }[];
title?; layout?='full'; … }` (`path` = column ids or labels in order, default every
column; a card can stop early). `full` = a wide board of lanes, copy centered above;
`split` = the board in a card beside the copy; `cards` = one tile per item with its own
stepper and a rolling stage label. Lanes reserve their busiest height; `meta` hides below
640px. Do: 3–4 columns, 3–6 cards. Don't: a roadmap, or a real board's worth of cards.

### TerminalReplay
Verb: call / integrate / verify. A command types itself behind a block caret, the
response streams line by line with JSON colors, a short spinner turns into a check and
the run ends on the status line. The window is always a dark surface from the brand hue
with its own tokens (`surfaceTokens`), so it reads on any page or band.
```tsx
<TerminalReplay title="api.verifly.dev" command="curl -X POST /v1/checks -d @id.json"
  lines={['{', '  "status": "verified",', '  "score": 0.982', '}']}
  status="200 OK · identity verified" paneLabels={['Request', 'Response', 'Verified']} />
```
Props: `{ command; lines: (string | { text, tone?: 'muted'|'accent'|'ok'|'alert' })[];
status; statusTone?: 'ok'|'alert'; title?; prompt?='$'; paneLabels?: [string, string,
string?]; highlight?=true; layout?='split'; … }`. `split` = one window; `full` = request
and response panes side by side with a status bar; `cards` = three tiles (request,
response, verified) with phase rails. Do: one real call, a command ≤ 40 characters,
4–12 lines. Don't: secrets, long logs, a non-technical audience.

### MetricShift
Verb: improve a number. The after figure rolls digit by digit from the before value (an
odometer: lower digits spin more, dropped leading digits roll out and the figure closes
in), the before figure is struck, the trend line draws (stroke-dashoffset) with its area
wiping in, and a dot lands on the last point.
```tsx
<MetricShift label="Month-end close" from={120} to={6} suffix=" h" fromLabel="Before"
  caption="Median over the first quarter" series={[120, 96, 70, 41, 22, 12, 8, 6]} />
```
Props: `{ label; from; to; locale?='en-US'; format?: Intl.NumberFormatOptions; prefix?;
suffix?; series?: number[] (default a smooth curve); fromLabel?; caption?;
color?=accent; layout?='split'; … }`. `split` = one metric card; `full` = a wide band,
figure left, wide chart right; `cards` = a before tile, an after tile and a trend tile.
Screen readers get "label: before → after". Do: ONE figure the founder stated, both
values in the same unit. Don't: invented metrics, several KPIs (use CountUp), prices.

## Helpers
- `readableText(color, size?)`, `solidFill(color)`, `textOnFill(fill)`, `MUTED_TEXT`:
  contrast-safe CSS color strings (see Contrast).
- `Surface`, `surfaceTokens(background)`, `useSurface(ref)`: section bands and surface
  awareness (see Surfaces).
- `StageCard`: an opaque, surface-aware card for your own content on a stage (see Your
  content on a stage).
- `EASE_OUT_EXPO` `[0.16, 1, 0.3, 1]`, `EASE_OUT_QUART`, `EASE_IN_OUT`, `cssEase(curve)`
  (converts a curve to a CSS `cubic-bezier()` string), `clamp`.
- `useShouldReduceMotion()`: hydration-safe; combines the OS setting with
  `MotionConfig reducedMotion="always"`.
- `useIsCoarsePointer()`, `useMediaQuery(query)`: hydration-safe (false on the
  server).
- `usePinSupport(ref, name?)` → `boolean`: false when an ancestor of `ref`'s element
  breaks sticky (see Pinned sections); true on the server. `findPinBreaker(el)` returns
  that ancestor (or null).
- `useRevealState({ once, amount, disabled })` → `{ ref, state: 'idle'|'hidden'|'shown' }`,
  for building a custom CSS-driven entrance with the same no-flash rules.
