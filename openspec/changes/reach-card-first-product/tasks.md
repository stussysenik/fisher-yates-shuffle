# Tasks: Reach A Card-First Product

## Table of Contents

- [Phase 0: Freeze The Definition](#phase-0-freeze-the-definition)
- [Phase 1: Trace Truth And Statistic Integrity](#phase-1-trace-truth-and-statistic-integrity)
- [Phase 2: Card-First Stage](#phase-2-card-first-stage)
- [Phase 3: Step Mechanics As The Product](#phase-3-step-mechanics-as-the-product)
- [Phase 4: Renderer Architecture And Mockup Mode](#phase-4-renderer-architecture-and-mockup-mode)
- [Phase 5: Product Hardening](#phase-5-product-hardening)

## Phase 0: Freeze The Definition

- [x] Add the OpenSpec layer under `openspec/`.
- [x] Define the product thesis and exit bar.
- [x] Link the roadmap from `README.md`.

## Phase 1: Trace Truth And Statistic Integrity

- [ ] Specify and document the deterministic seed and PRNG contract.
- [ ] Move every displayed metric to an exact trace-derived helper instead of scattered view logic.
- [ ] Add tests for seed/frame reproducibility, per-frame invariants, and tracked-card integrity.
- [ ] Add one explicit failure-mode test for invalid or inconsistent trace state.
- [ ] Add one smoke command that proves the same seed lands on the same final permutation.

## Phase 2: Card-First Stage

- [ ] Replace the current panel-first composition with a deck-dominant stage.
- [ ] Make cards directly encode mutable prefix, fixed suffix, `i`, `j`, tracked card, and last swap.
- [ ] Push seed and transport into edge overlays rather than heavyweight modules.
- [ ] Ensure small-screen behavior preserves the spatial model instead of collapsing into a generic stacked page.

## Phase 3: Step Mechanics As The Product

- [ ] Implement one synced playhead across deck, tracking, ledger, and audit views.
- [ ] Add explicit swap-causality overlays such as ghosts, arrows, or origin markers.
- [ ] Split the interface into `perform` and `audit` modes with shared deterministic state.
- [ ] Remove explanatory prose that is only compensating for weak mechanics.
- [ ] Add one focused interaction test for forward/backward desynchronization.

## Phase 4: Renderer Architecture And Mockup Mode

- [ ] Refactor the current skin system into card-renderer-only swaps.
- [ ] Add a `mockup` mode with minimal chrome and screenshot-ready composition.
- [ ] Rebuild the five skins against the new card-first stage instead of against page themes.
- [ ] Add reduced-motion handling that keeps causality legible.

## Phase 5: Product Hardening

- [ ] Add a visual verification checklist for card-first quality.
- [ ] Add one baseline smoke path for `perform`, `audit`, and `mockup` modes.
- [ ] Update `README.md` so the repo describes the product correctly.
- [ ] Remove obsolete dashboard-era affordances once the new surface is in place.
