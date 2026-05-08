# Synapse Prototype

## Tech Stack

- **Next.js** (App Router, `src/` directory)
- **TypeScript**
- **Tailwind CSS v4**
- **Inter** — Google Font, loaded via `next/font/google`, CSS variable `--font-inter`
- **lucide-react** — icons
- **@faker-js/faker** — mock data

## Project Setup

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

---

## Azure Archipelago Design System

Azure Archipelago is a premium editorial design system built around tonal depth, generous whitespace, and asymmetric layouts. The goal is a magazine-quality feel — never clinical or utilitarian.

### Core Philosophy

- Depth through **tonal stacking**, never drop shadows
- **No 1px borders** — use ghost borders (0.5px, 20% opacity) or tonal surface shifts
- **Generous whitespace** — minimum 24px padding on all cards and containers
- Embrace **asymmetry** in layouts; avoid rigid symmetrical grids
- **Never** use pure black or neutral grey text

---

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| `surface` | `#effbff` | Page/app background |
| `container-low` | `#dff8ff` | Card and panel backgrounds |
| `container-lowest` | `#ffffff` | Elevated surfaces, inputs |
| `primary` | `#e49038` | Primary actions, accents |
| `on-surface-variant` | `#3e494a` | Secondary/supporting text |

**Secondary** color is teal — used for outlines, secondary buttons, and tonal accents.

Text should use `on-surface-variant` (`#3e494a`) for body and secondary content. Reserve near-black only for display/headline text.

---

### Typography

All type uses **Inter** at the weights and sizes below. No other typefaces.

| Scale | Size | Weight | Usage |
|---|---|---|---|
| `display-lg` | `3.5rem` | 500 | Hero headlines, page titles |
| `headline-md` | `1.75rem` | 500 | Section headings |
| `title-md` | `1.125rem` | 500 | Card titles, sub-headings |
| `body-lg` | `1rem` | 300 | Body copy, descriptions |
| `label-md` | `0.75rem` | 500 | Labels, tags, captions |

Tailwind utility classes to define in your global CSS or components:

```css
.text-display-lg  { font-size: 3.5rem;   font-weight: 500; }
.text-headline-md { font-size: 1.75rem;  font-weight: 500; }
.text-title-md    { font-size: 1.125rem; font-weight: 500; }
.text-body-lg     { font-size: 1rem;     font-weight: 300; }
.text-label-md    { font-size: 0.75rem;  font-weight: 500; }
```

---

### Containers & Cards

- **Border radius**: `12px` for standard containers, `16px` for larger feature cards
- **Padding**: minimum `24px` on all sides — use `32px` or `40px` for editorial cards
- **No drop shadows** — layer surfaces using `surface` → `container-low` → `container-lowest`
- Ghost border when a boundary is needed: `border border-[#3e494a]/20` at `0.5px` width

```tsx
// Standard card
<div className="bg-[#dff8ff] rounded-xl p-6">

// Elevated card on top of surface
<div className="bg-white rounded-2xl p-8">
```

---

### Buttons

**Primary**
- Background: `#e49038`, text: white, radius: `12px`
- Hover: `translateY(-2px)` — no color change

```tsx
<button className="bg-[#e49038] text-white rounded-xl px-5 py-2.5 font-medium
  transition-transform hover:-translate-y-0.5">
  Label
</button>
```

**Secondary**
- Teal ghost border (`0.5px`), teal text, transparent background
- Hover: `translateY(-2px)` — no color change

```tsx
<button className="border border-teal-500/20 text-teal-600 rounded-xl px-5 py-2.5 font-medium
  bg-transparent transition-transform hover:-translate-y-0.5">
  Label
</button>
```

---

### What to Avoid

- `border` at `1px` solid — always use ghost borders or drop the border entirely
- `shadow-*` utilities — no drop shadows anywhere
- `text-black`, `text-gray-*`, `text-neutral-*` — use `text-[#3e494a]` or surface-relative tokens
- Tight nesting with small padding (`p-2`, `p-3` on cards)
- Symmetric, rigid grid layouts — prefer intentional asymmetry
- Color changes on hover — only use `transform: translateY(-2px)`
