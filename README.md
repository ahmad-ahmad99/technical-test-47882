Test ID: 47882

# Wyze Security System Builder (Frontend Take-Home)

React prototype of a Wyze-style security bundle builder: a 4-step accordion on the left and a live **Your security system** review panel on the right.

## Run from a clean clone

```bash
npm install
npm run dev
```

Production check:

```bash
npm run build
npm run preview
```

Default dev URL: `http://localhost:5173`

## Take-home requirements (checklist)

| Requirement | Implementation |
|-------------|----------------|
| 4-step accordion; step 1 open on load | `src/data/catalog.json` + `useBuilderStore.expandedStepId` |
| Product cards from JSON (no hardcoded per-product markup) | `ProductCard` + `catalog.json` |
| Per-variant quantities; card stepper follows active chip | `makeLineItemKey`, `activeVariants`, `useProductCard` |
| Review panel grouped by category | `useReviewLines` → `ReviewPanel` |
| Stepper sync builder ↔ review | Shared `useBuilderStore.quantities` |
| “N selected” per step | `countSelectedProductsInStep` in `useBuilderStepPanel` |
| Live totals / savings | `computeCartTotals` in `useReviewPanel` |
| Save / restore configuration | In-memory cart until **Save my system for later** writes `localStorage` (`wyze-security-system-config`); reload restores only that snapshot |
| Desktop fidelity + responsive tablet/phone | Theme tokens in `src/theme/palette.ts`, viewport hooks |
| Checkout placeholder | `CheckoutDialog` |

## Architecture (UI vs logic)

```
src/
  components/     # Presentational UI (MUI + layout)
  hooks/          # View logic: store wiring, derived state, handlers
  store/          # Zustand cart state + explicit save helper
  data/           # catalog.json, seed quantities, types
  theme/          # Single source for colors/spacing (no raw hex in components)
  utils/          # Pure helpers (pricing, catalog, line-item keys)
  pages/          # Builder shell (lazy-loaded)
```

**Convention:** Components render UI; hooks own side effects, store subscriptions, and callbacks (`useProductCard`, `useBuilderStepPanel`, `useReviewPanel`, `useBuilderPersistHydration`, `useReviewLines`).

## Code splitting

Vite manual chunks separate **MUI**, **React/Zustand**, **builder**, and **review** bundles. Route-level lazy loading: `BuilderPage`, `ReviewPanel`, `ProductGrid`.

## Assets

Product and swatch images live under `public/products/` and `public/swatches/` with descriptive filenames referenced from `catalog.json`. **`dist/`** is build output (gitignored)—run `npm run build` to regenerate; do not commit.

## Decisions & tradeoffs

- **Gilroy / TT Norms** via `public/fonts/` and `theme/fonts.css` for brand typography.
- **Accordion step icons** use committed PNG sprites in `public/icons/accordion-raster/` (source SVGs in `public/icons/*.svg`).
- **Placeholder checkout** only—no backend.
- Empty cart on first visit. Cart changes are **not** auto-saved on refresh—only **Save my system for later** persists; the next page load restores that snapshot.

## Tests & lint

```bash
npm test
npm run lint
```

Pure helpers (`pricing`, line-item keys) are covered with Vitest. UI is validated via build + manual responsive checks.

## Self-review notes

- Colors and spacing live in `src/theme/palette.ts` (`theme.extended.*`); components should not use raw hex except in the palette file.
- Review UI is split into `ReviewTitleBlock`, `ReviewLineItemsSection`, and `ReviewCheckoutFooter` for easier maintenance.
- Accordion step headers expose `aria-expanded`; checkout totals use `aria-live="polite"`.