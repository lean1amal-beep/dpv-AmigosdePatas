# Amigos de Patas — Design System

Amigos de Patas is a pet grooming shop and "centro de estética animal" in **Queimados, Rio de Janeiro**, in business roughly ten years. It offers banho, several kinds of tosa, escovação, a leva-e-traz pickup service and pet accessories. There is no online booking: every job starts as a WhatsApp conversation — **(21) 96811-1072** — and the whole site exists to produce that message. Instagram is the brand's live portfolio: **@amigosdepatasesteticaanimal**.

The business's differentiator, in its own words, is not facilities but care: one specialist stays with each pet, each animal's temperament is respected, and the result is visible when the tutor picks the pet up. Long-standing clients ("não confio em mais ninguém") are the proof.

## Sources used to build this system

| Source | What it gave |
| --- | --- |
| `uploads/Amigos-de-Patas-logo.JPG` (1080×1080 JPEG, white background) | The whole visual identity: navy double ring, sky-blue inner disc, blue ribbon, brushed white wordmark, serif tagline, scattered paw prints, pink grooming scissors, two illustrated Yorkshire terriers in warm tan. Copied to `assets/logo-amigos-de-patas.jpg`. |
| `uploads/screencapture-cameliaesteticaanimal-br-2026-09-06-15_22_59.png` — full-page screenshot of **cameliaesteticaanimal.com.br** | **Structural reference only** (section order, header + CTA, hero with illustrated dog, about, service cards, team block, testimonials, Instagram feed, booking + map, footer). Its yellow/green identity is deliberately *not* carried over. |
| Client-supplied copy (Portuguese, in the brief) | Every headline, paragraph, service name, testimonial and FAQ answer in this system is that copy, verbatim. |

No codebase, Figma file, font binaries or photography were supplied. Everything flagged as a substitution is listed under [Gaps & substitutions](#gaps--substitutions).

---

## Content fundamentals

The copy is Brazilian Portuguese, spoken to a single pet owner. It is warm, plain and slightly conversational — it never sells with adjectives, it sells with recognition of what the tutor already feels.

**Voice**
- **Second person singular, always.** "Seu pet", "você percebe", "conte o que você precisa". The reader is one person, never "nossos clientes".
- **The brand speaks as "a gente"**, not "nós" and not the company name in the third person: "A gente trabalha com carinho e paciência", "a gente respeita". "Amigos de Patas" appears only when the name itself is the subject ("Na Amigos de Patas, cada pet é acompanhado…").
- **Concessive honesty** is a signature move: admit the obvious, then redirect. "Pode até existir um lugar mais bonito. **Mas o que importa é como seu pet volta para você.**" / "Não é só sobre usar produtos caros. É sobre saber fazer."
- **Short declaratives, one idea per line**, often three in a row: "Tem pet tranquilo. Tem pet que não para quieto. Tem pet que fica com medo."
- **Bold carries the payoff**, always the last line of a block: "**Seu pet é família. E merece ser cuidado assim.**"
- Recurring vocabulary: *carinho, paciência, capricho, cheiroso, bem escovado, confiança, do jeitinho, de verdade*. Diminutives are welcome (*limpinho, fotinhas, velhinho, jeitinho*).

**Casing**
- Section headlines are **UPPERCASE**, set in the marker face: `SEU PET BEM CUIDADO. E DO JEITINHO QUE VOCÊ GOSTA.`
- Service names are uppercase: `TOSA NA TESOURA`.
- Buttons are uppercase with wide tracking, bracketed in the source copy: `[ PEDIR ORÇAMENTO ]` → rendered as a pill button labelled `PEDIR ORÇAMENTO`.
- FAQ questions uppercase, answers in sentence case.
- Body copy is sentence case with full punctuation and real accents.

**Emoji** — yes, sparingly and only affectionately: 🐾 closing a playful line, 🐶🐱 in the Instagram headline, 😅 after the joke about the bossy pet. Never in navigation, buttons, form labels or FAQ answers. Never more than one per paragraph. Contact details use 📍📱📸 in the source copy; on the website these become Lucide icons instead.

**Never** — pricing (all quotes go through WhatsApp), invented testimonials attributed to named clients (the four quotes are briefing references, labelled as such until real ones are collected), invented opening hours, or English words where Portuguese exists.

---

## Visual foundations

Everything derives from the logo: navy ring, sky disc, blue ribbon, white brushed lettering, graphite paw prints, warm tan dogs.

**Colour.** Three blues do all the work — **Navy 800 `#1B3A6B`** for deep grounds and headings, **Blue 600 `#2F6FDB`** for every action and link, **Sky 300/100** for alternating light grounds. Graphite `--ink-*` carries body copy and the paw texture. One warm accent, **Amber 500 `#F2B544`**, is reserved for the single "Pedir orçamento" button in each section — it recovers the warmth the reference site got from yellow without competing with the blue. Tan `#D9A86B` echoes the dogs' fur and is for illustration only, never type. Max two background colours per screen plus white. Green appears exactly once, as WhatsApp's own `#25D366`, and only on a button that really opens WhatsApp.

**Type.** Three faces, strictly divided. Display = **Permanent Marker** (stand-in for the logo lettering) for the hero headline and the logo wordmark ONLY — never for section titles, card titles or paragraphs. Headings = **Montserrat** (`--font-heading`), 800 for section headlines and 700 for card titles, uppercase with −0.015em tracking — heavy, geometric and sober. Serif = **Playfair Display italic** for the tagline "Centro de estética animal", section kickers and client quotes. Body/UI = **Quicksand** at weight 500 for copy, 700 for headings and labels; uppercase + 0.06em tracking on buttons, 0.14em on field labels. Body copy runs 17px/1.7 at a 52–62ch measure.

**Backgrounds.** Flat colour, in rotation: white → Sky 100 → white → Sky 300 → Navy. Two gradients only — `--gradient-hero` (navy → blue, 135°) for the hero, `--gradient-deep` (navy 800 → 900) for the contact block. Photographic sections get the `--scrim-photo` navy scrim under white type. No noise, no texture images, no bluish-purple gradients.

**Pattern.** Scattered paw prints (`PawField`) at 10–16% opacity, rotated −22° to +24°, four to eight per section, at most one field per section. This is the only decorative pattern in the system.

**Shape.** Cards and media 24px radius, fields and FAQ rows 16px, checkboxes 6px, buttons and badges fully pill. Circles are a brand shape, not just a radius: the logo's double ring reappears as `CircleFrame` around team photos and testimonial avatars. Section titles can sit inside a notched `Ribbon`, taken from the logo's banner.

**Borders and shadows.** Borders are 2px and sky-tinted (`--border-sky`), which is what makes a card read as "ours"; grey `--border-soft` is only for form chrome. Shadows are navy-tinted and soft — `--shadow-sm` at rest on cards, `--shadow-md` on hover, `--shadow-lg` under the dialog, and one amber glow `--shadow-cta` under the CTA button. No inner shadows anywhere. Cards never take a coloured left border.

**Motion.** 200ms `cubic-bezier(.2,.7,.3,1)` for hover, focus and accordion; 120ms for presses; a 600ms fade + 12px rise for scroll-in reveals. Buttons get `--ease-bounce` on their transform, which is the only playful easing in the system. Nothing loops, nothing parallaxes, and `prefers-reduced-motion` collapses all durations to 1ms.

**States.** Hover = 2px lift plus one darker step (`Blue 600 → 700`, `Amber 500 → 600`); soft/ghost buttons hover to Sky 100/200. Press = `scale(.97)`, no colour change. Focus = 3px blue ring `--ring-focus` outside a blue border. Disabled = 45% opacity, no pointer events. Links are Blue 600, hovering to Navy 700, underline on hover only.

**Transparency and blur.** Only in two places: the sticky header (white at 92% + 10px blur) and the dialog scrim (navy at 62% + blur). On-navy surfaces use `rgba(255,255,255,.06–.26)` fills instead of new colours. Type is never set in a translucent colour.

**Imagery.** Warm, bright, close-up, candid — hands in the work, pets mid-finish, tutor and pet together. Not moody, not desaturated, no black & white, no grain. Aspect ratios 4:5 (hero, portrait), 4:3 (service and story blocks), 1:1 (Instagram grid, avatars). **No photography was supplied**, so every image position renders as a `PhotoFrame` slot that names the shot that belongs there. Do not substitute stock photos.

**Layout.** 1160px container, 24px gutters, 96px vertical section padding (64px on tight sections). Two-column story blocks alternate side to side. The header is the only fixed element; the CTA is repeated at hero, serviços, closing and contato — four times, never more. Grid and flex with `gap`; auto-fit service grids at a 240px minimum.

---

## Iconography

No icon set, icon font or SVG sprite was supplied with the brand. The system uses **[Lucide](https://lucide.dev) (v0.469.0, 2px stroke, rounded caps)** — the closest match to the logo's rounded, friendly line work — loaded from the unpkg CDN as static SVGs and masked to `currentColor` by the `Icon` component. **This is a substitution; flagging it for review.**

- **Brand-approved slugs:** `paw-print` (the signature glyph — decoration, bullets, badges), `scissors` (tosa, echoing the pink scissors on the logo ribbon), `droplets` (banho), `wind` (escovação/secagem), `sparkles` (tosa higiênica), `truck` (leva e traz), `shopping-bag` (acessórios), `heart`, `star`, `phone`, `map-pin`, `instagram`, `message-circle` (WhatsApp), `clock`, `camera`, `chevron-down`, `chevron-right`, `check`, `menu`, `x`.
- **Colour** always comes from `currentColor` — Blue 600 on light grounds, Sky 300 on navy, inherited inside buttons.
- **Sizes**: 14 in badges, 18–20 in buttons and lists, 26 in service circles, 18–36 for decorative paws.
- Feature icons sit in a 52px Sky 100 circle; contact icons in a 40px translucent white circle on navy.
- **Emoji are content, not icons** — they belong in copy (🐾 🐶🐱 😅), never as UI affordances. Unicode characters are not used as icons; the em dash in "Queimados — RJ" and the curly quotes in testimonials are the only special characters in use.
- The pink grooming scissors and the two illustrated Yorkies exist only inside the supplied logo raster. They are **not** available as separate art, and must not be redrawn.

---

## Index

| Path | What's there |
| --- | --- |
| `styles.css` | The single entry point consumers link. Imports only. |
| `tokens/fonts.css` | Google Fonts import for Montserrat, Permanent Marker, Playfair Display, Quicksand. |
| `tokens/colors.css` | Base scales (navy, blue, sky, amber, tan, ink) + semantic aliases. |
| `tokens/typography.css` | Font families, size scale, weights, tracking, composed `--type-*` roles. |
| `tokens/spacing.css` | 4px scale, container, gutter, section rhythm. |
| `tokens/shape.css` | Radii, border widths, shadows, focus ring, photo scrim, blur. |
| `tokens/motion.css` | Durations, easings, hover/press transforms, reduced-motion overrides. |
| `guidelines/*.card.html` | 21 foundation specimen cards (Colors, Type, Spacing, Brand). |
| `assets/logo-amigos-de-patas.jpg` | The supplied logo raster — the only brand asset in existence here. |
| `ui_kits/website/` | Full one-page website recreation + its README. |
| `templates/landing-page/` | Copy-and-edit landing page template (Design Component). |
| `thumbnail.html` | Homepage tile for this design system. |
| `SKILL.md` | Agent Skills entry point. |

### Components

**core** — `Button`, `IconButton`, `Icon`, `Badge`, `Card`, `Ribbon`
**brand** — `Logo`, `CircleFrame`, `PhotoFrame`, `PawField`
**sections** — `SectionHeading`, `ServiceCard`, `TestimonialCard`, `FaqItem`
**forms** — `Input`, `Textarea`, `Select`, `Checkbox`

Each directory holds `<Name>.jsx`, `<Name>.d.ts`, `<Name>.prompt.md` and one `@dsCard` HTML specimen.

**Intentional additions** (no source defined a component inventory, so this is a from-scratch set sized to the one product — a marketing site):
- `Icon` — wrapper needed because the brand has no icon set of its own; centralises the Lucide substitution so it can be swapped in one file.
- `PawField`, `CircleFrame`, `Ribbon`, `Logo` — the logo's four graphic devices, promoted to components so they stay consistent.
- `PhotoFrame` — carries the "no photography yet" slot state, so mockups stay honest.

### UI kits

- **`ui_kits/website/`** — the institutional one-page site: sticky header, navy gradient hero, five narrative story blocks, eight service cards, four testimonials, Instagram grid, closing CTA, FAQ accordion, navy contact block with map slot, footer. Interactive: nav anchors, FAQ expansion, and a two-step "Pedir orçamento" dialog ending in the WhatsApp handoff.

No mobile app, dashboard, docs site or slide template was supplied, so none were invented.

---

## Gaps & substitutions

1. **Fonts are Google substitutes.** No brand font files exist. Permanent Marker approximates the logo's rough brushed lettering (it is heavier and more regular than the real thing); Playfair Display stands in for the hand-drawn serif tagline; Montserrat carries the headlines and Quicksand the body. **If you have the original lettering as vector or a font file, send it.**
2. **Icons are Lucide**, not a brand set. Documented above.
3. **No photography.** Every image is a labelled empty slot naming the shot suggested in the brief.
4. **Logo is a square JPEG on white** — no vector, no transparent PNG, no horizontal lockup, no icon-only mark. It cannot sit on navy without a white plate. The illustrated Yorkies and scissors are not available as standalone art. **A vector logo would unlock a lot.**
5. **Testimonials are the briefing's reference phrases**, marked as placeholders on the page.
6. **Address:** Rua Professora Joana D'Arc, LT 9 — Queimados, RJ.
7. **Still unconfirmed:** opening hours, team names and photos, the exact founding year behind "cerca de 10 anos".
