# Fisher-Yates, Made Visible

A minimal experience-design-engineering implementation of Fisher-Yates shuffle.

This repo is not trying to be a generic card game. It is a small instrument panel for one algorithm:

- every shuffle step is recorded
- every swap is inspectable
- any card can be tracked across the full trace
- the visual language can be swapped without touching the mechanism

## OpenSpec Roadmap

The canonical product plan now lives under `openspec/`.

- [openspec/project.md](./openspec/project.md)
- [openspec/changes/reach-card-first-product/proposal.md](./openspec/changes/reach-card-first-product/proposal.md)
- [openspec/changes/reach-card-first-product/design.md](./openspec/changes/reach-card-first-product/design.md)
- [openspec/changes/reach-card-first-product/tasks.md](./openspec/changes/reach-card-first-product/tasks.md)
- [openspec/changes/reach-card-first-product/specs/card-first-product/spec.md](./openspec/changes/reach-card-first-product/specs/card-first-product/spec.md)

This is the path away from a dashboard-like demo and toward a real card-first product.

## Why This Stack

`TypeScript + React + Vite` is the correct `v1` here.

Why:

- the core trace model stays explicit and portable
- the demo surface is fast to iterate on
- the result is easy for frontend and design-engineering audiences to inspect
- motion and theming are easier to prove in a browser than in a side-runtime experiment

## Why Not Lua First

Lua is underrated.

It would be a strong follow-up for:

- a `LÖVE` version
- a terminal or embedded teaching tool
- a compact algorithm playground

It is not the right first public artifact for this brief because the public story is design engineering, interaction systems, and visible state transitions. Browser delivery wins that trade.

## What The Demo Proves

- deterministic seeded shuffle traces
- stepwise forward/back navigation
- tracked-card history across all frames
- five distinct skins sitting on top of the same engine

## Commands

```bash
npm install
npm run dev
npm run pi -- "critique this interface"
npm run test
npm run build
```

## Next Moves

- add autoplay with variable cadence
- add a compare mode for two seeds side by side
- add a `LÖVE` or TUI adaptation once the interaction model is fully stable
