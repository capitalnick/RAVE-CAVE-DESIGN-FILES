# RAVE CAVE Design System — Figma Make Guidelines

## Token Authority
- RAVE CAVE `--rc-*` tokens are the source of truth for all colours, spacing, and sizing.
- shadcn/ui tokens (`--primary`, `--border`, etc.) are bridged to `--rc-*` values in theme.css.
- Never use raw hex values in component code. Always reference `var(--rc-*)`.

## Component Naming
- RAVE CAVE custom components: PascalCase, `RC` prefix for collision-prone names.
- shadcn/ui primitives: lowercase, in `src/components/ui/`.
- When both exist, prefer the RAVE CAVE `RC` version for design-system surfaces.
- Use shadcn for structural primitives not yet built in RAVE CAVE (Dialog, Select, Tabs, Sheet, etc.).

## Typography
- Display / Headlines: Satoshi Black (700–900)
- Body / UI: Instrument Sans (400–600)
- Mono / Metadata: Space Mono (400–700)
- Chips, labels, metadata: Space Mono, uppercase, tracking-wider

## Accents — Three Only
- Pink (#FF006E): Brand, red wine, Rémy, primary CTA
- Acid (#C7FF00): Energy, white wine, "Drink Now", active states, checkbox checked
- Coral (#FF6A4D): Warmth, rosé, warnings, "Past Peak", destructive

## Import Convention
- Import `cn` from `@/lib/utils` — never redefine locally.
- Import RAVE CAVE components from `@/app/components` barrel export.
- Import shadcn primitives from `@/components/ui/*`.
