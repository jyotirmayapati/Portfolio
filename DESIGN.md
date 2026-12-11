# DESIGN.md

The design system for this portfolio. Read this before changing any UI. The source of truth is
`src/theme/Theme.jsx` (tokens, type, motion) and `src/components/ui.jsx` (primitives); the live
version of everything below is at `/styleguide`.

## Character

Editorial and quiet: a serif display face, a light sans for reading, mono for labels, one warm
gold accent on a near-black or warm off-white page. Motion is slow-in, soft-out and never
decorative for its own sake. Every effect has a reduced-motion version.

## Rules

1. **Never write a raw colour.** Use a semantic token (`fg.default`, `border.subtle`, `accent`…).
   If a colour you need doesn't exist, add a token to `COLOR_TOKENS` and a contrast check to
   `CONTRAST_CHECKS`; the test suite fails if any text pair drops below WCAG AA.
2. **Never write a font stack or a one-off type size.** Use `textStyle` (below) or the
   `fontFamily="heading" | "body" | "mono"` tokens.
3. **Nothing smaller than 11px.** Buttons and navigation targets are at least 44 × 44px.
4. **Use the primitives** from `ui.jsx` before building new ones: `Section`, `SectionHeader`,
   `Reveal`, `Button`, `Pill`, `Eyebrow`, `Label`, `Em`, `Rich`, `VisuallyHidden`.
5. **Animate `transform` and `opacity` only**, with the site curve. List transition properties;
   never `transition: all`.
6. **Respect reduced motion.** Framer Motion is wrapped in `MotionConfig reducedMotion="user"`;
   scroll-linked effects and View Transitions check `useReducedMotion` / `prefersReducedMotion()`
   themselves.
7. **Links navigate, buttons act.** Every navigation target is a real `<a>` or router `Link`.

## Colour

Semantic tokens, light / dark. Components only ever use the names.

| Token | Light | Dark | Use |
|---|---|---|---|
| `bg.canvas` | `#f8f7f4` | `#0a0a0a` | Page background |
| `bg.alt` | `#f2f1ee` | `#080808` | Alternate section background |
| `fg.default` | `#0c0c0c` | `#f5f5f5` | Headings, primary text |
| `fg.body` | `#4a4a4a` | `#c0c0c0` | Secondary text in lists |
| `fg.muted` | `#5f5b56` | `#8c8c8c` | Body copy |
| `fg.subtle` | `#6f6b66` | `#808080` | Labels, metadata |
| `accent` | `#856739` | `#c8a97e` | Links, highlights, focus ring |
| `accent.hover` | `#6f5530` | `#b89560` | Accent on hover |
| `accent.contrast` | `#ffffff` | `#0a0a0a` | Text on an accent fill |
| `border.input` | `#8a857f` | `#5e5e5e` | Form field edges (3:1 non-text contrast) |
| `border.strong` | `#d8d4ce` | `#2a2a2a` | Pills, outlines |
| `border.default` | `#e2dfd9` | `#1c1c1c` | Row and card rules |
| `border.subtle` | `#e8e4de` | `#161616` | Section dividers |

The gold is darker in light mode because `#c8a97e` on the light page is only 2.1:1.
Errors use Chakra's `red.600` (light) / `red.300` (dark), both above 4.5:1.

## Type

Fonts are self-hosted variable fonts: Playfair Display (`heading`), Inter (`body`),
JetBrains Mono (`mono`).

| `textStyle` | Font | Size (mobile → desktop) | Notes |
|---|---|---|---|
| `display` | Playfair | 58 → 80 → 96px | Hero name only; line-height 1 |
| `h1` | Playfair | 48 → 80 → 104px | One per page |
| `h2` | Playfair | 34 → 50px | Section headings |
| `h3` | Playfair | 28 → 34px | Sub-sections |
| `lead` | Inter 300 | 17 → 20px | Opening paragraph, `fg.muted` |
| `body` | Inter 300 | 16px, line-height 1.85 | Reading text, `fg.muted` |
| `small` | Inter 300 | 14px | Captions, notes, `fg.subtle` |
| `eyebrow` | Mono | 12px, 0.25em tracking, uppercase | `[ 01 / About ]` labels, `accent` |
| `label` | Mono | 11px, 0.2em tracking, uppercase | Metadata, `fg.subtle` |

Headings end with an italic accent phrase using `<Em>`: "Selected *projects.*"

## Layout

- Content container: `maxW="1280px"`, centred, gutter `px={{ base: 6, md: 10 }}` (24 / 40px) inside
  the max width. Every page and section uses this, so all left edges line up.
- Sections: `py={{ base: 20, md: 28 }}` (80 / 112px). Alternate `bg.canvas` and `bg.alt`.
- Section header: `SectionHeader` renders the eyebrow, a hairline rule to the right edge, and the h2.
- The fixed navbar is 61px tall; sticky bars below it start at `top="61px"`.
- Anchor jumps and keyboard focus clear the sticky bars through `scroll-padding-top` in `index.css`
  (76px, or 130px when the case-study contents bar is on the page). Don't add `scrollMarginTop`
  to make room for the navbar.
- Rules are 1px lines in a border token; no shadows except floating media and dialogs.

## Motion

- Curve: `cubic-bezier(0.22, 1, 0.36, 1)` (`MOTION.ease` / `MOTION.easeCss`). One curve everywhere.
- Durations: fast 0.25s (colour, hover), base 0.45s (menus, panels), slow 0.8s (content entering).
  Page transitions run at 0.6s.
- Entrances: `Reveal` fades and lifts once when scrolled into view.
- Page transitions use the View Transitions API. Shared elements are named with
  `vtName("title" | "media", slug)`; only one element per name may be visible at a time.
- The theme switch reveals the new theme as a circle from the toggle (`useThemeSwitch`).
- Pressed state: `transform: scale(0.97)` on buttons.

## Components

- `Button`: variants `solid` (accent fill), `outline` (accent border), `ghost` (text). Mono 12px
  uppercase, min height 44px. Pass `as="a"` or `as={RouterLink}` for links.
- `Pill`: mono label in a `border.strong` outline, rendered as an `<li>` inside a `<ul>`.
- Forms: label above the field (`label` style), bottom border only (`border.input`), accent on
  focus, error text below linked with `aria-describedby`, focus moves to the first error.
- Command menu (⌘K / Ctrl K): ARIA combobox in a modal; results grouped; announced via a live region.

## Accessibility checklist

- One `h1` per page; sections are `<section aria-labelledby>`.
- Skip link to `#main`; visible 2px accent focus ring on `:focus-visible`.
- Decorative icons and images: `aria-hidden` / `alt=""`.
- Async changes (form status, copied email, result counts) go through `aria-live="polite"`.
- Anything that moves for more than five seconds (autoplaying video) has a visible pause control.
- Dim text by colour (`fg.subtle`), not opacity, so it stays above 4.5:1. The scroll-reveal paragraph
  floors at 0.6 opacity for the same reason.
- An `aria-label` on a control with visible text starts with that text ("JP, Jyotirmaya Pati, home").
