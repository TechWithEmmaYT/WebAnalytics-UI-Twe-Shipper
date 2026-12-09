# Design System: Plumbline

## 1. Product
- What it is: web analytics that shows which source paid you.
- For: indie makers, small SaaS teams and agencies who sell online.
- Main action: **Start free trial** (goes to `/sign-up`)
- Proof we have: the product itself (built from the real dashboard components), plus realistic testimonials and numbers.
- Data: realistic, to replace in `components/landing/data.ts` (testimonials, stats, FAQ, plans) and `lib/data/*` (the demo account and sites).

## 2. Atmosphere
A precise instrument for people who ship. It reads like a spec sheet: ink on paper, hairlines and mono labels. Colour only appears where money or something live is happening.
- Character: exact, calm, quietly confident
- World: a surveyor's drawing: ruled lines, + registration marks, hatching
- Moments: the live dashboard in the hero, and the "payment attributed" feed. Everything else stays monochrome.
- Signature: a live emerald status dot with a mono event line (`14:02:11  stripe  $49.00  ← x.com/@mira`)
- Density: 4 on marketing, 8 in the app
- Variance: 3 (centred, symmetric, framed by rails)
- Motion: 4 (short rises in, one live element per visual)
- Foundation: the TechWithEmma **Technical** kit (already in `app/globals.css` and `components/ui`). It fits because analytics is a developer and data tool: mono labels, dense and exact.

## 3. Colour roles
| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| --background | oklch(1 0 0) | oklch(0.145 0 0) | page |
| --foreground | oklch(0.145 0 0) | oklch(0.985 0 0) | text |
| --primary | oklch(0.178 0 0) ink | oklch(0.92 0 0) | the main action, focus, selection |
| --muted / --muted-foreground | 0.97 / 0.556 | 0.269 / 0.708 | quiet surfaces, labels |
| --border | oklch(0.922 0 0) | white 10% | hairlines, rails |
| --chart-4 | emerald oklch(0.70 0.15 150) | same | revenue, live, success |
| --chart-5 | amber oklch(0.75 0.14 60) | same | warnings, goals |
| --destructive | kit red | kit red | errors |
Neutrals are pure neutral, the kit's single family. The only hue is emerald for money and live states, and amber for warnings.

## 4. Typography
- Headings: Geist 600, tracking -0.03em. Hero `text-4xl sm:text-6xl`, h2 `text-3xl sm:text-4xl`, h3 `text-base`
- Body: Geist, 16px on marketing and 13–14px in the app, line height 1.6
- Mono: JetBrains Mono for eyebrows, labels, IDs, timestamps and table heads: `font-mono text-[11px] uppercase tracking-[0.08em]`
- Numbers: `tabular-nums` everywhere

## 5. Components
- Buttons: the kit Button, square corners (`--radius` 2px base). One primary per view. Secondary is outline.
- Cards: hairline border, no shadow, `p-5`. Shared hairlines in grids (cells), not floating cards.
- Inputs: 32–40px, label above, shadcn `Field` + Zod.
- Badges: mono, square, status colour dot.

## 6. Layout
- Container: `max-w-6xl` between rails (`FrameRow`), `px-6`. Sections `py-24`, or `py-16` on phones.
- Grid: 12 columns, bento cells share hairlines. One column under 768px.
- Landing sections: navbar, hero (live dashboard), works-with strip, features bento, how it works, stats, testimonials, pricing, FAQ, closing CTA, footer.

## 7. Motion
- Library: motion/react. Entrance: fade and 12px rise, 60ms stagger, once in view.
- Springs take two keyframes. Loops use ease.
- Loops only on live visuals (online dot, event feed), and they stop under prefers-reduced-motion.

## 8. Assets
- Logo: the plumb-bob mark in `components/brand/logo.tsx`
- Integration logos: svglogos.dev (Stripe, Paddle, Lemon Squeezy, Next.js, Vercel, Shopify, WordPress, Webflow, Framer)
- Faces: Unsplash portraits, each checked
- Product shots: the real dashboard components, rendered live

## 9. Banned
- Sparkle or wand icons, emoji icons, purple-to-blue gradients, neon glows, coloured blur blobs
- Three equal feature cards in a row
- "Unleash", "Elevate", "Seamless", "Next-gen", "Revolutionize", "Supercharge"
- Lorem ipsum, John Doe, Acme, round fake stats

## 10. Assumptions and open questions
- ASSUMPTION: the brand name "Plumbline" is a placeholder (`lib/site.ts`)
- ASSUMPTION: the primary stays the kit's ink. A brand colour can replace `--primary` later.
