# Fisher-Yates, Made Visible

One algorithm gets a trace panel: every swap recorded, any card tracked, five skins swappable.

**Reviewed 2026-11-27** · 2026-05-29 → 2026-05-29 · 1 commit

- **What it is** — browser demo with seeded Fisher-Yates traces and stepwise forward/back navigation
- **Focus** — making the mechanism inspectable without turning it into a generic card game
- **Learning outcome** — keeping trace logic portable while motion and theming live in the view layer
- **Innovation** — five visual skins sit on one engine, so design changes never touch the shuffle model
- **Build** — one-day build, 1 commit

## Screenshots / evidence

No captured visual surface — no browser captures were committed.

## Run

```sh
npm install
npm run dev
npm run pi -- "critique this interface"
npm run test
npm run build
```

## Details

- Lua is deferred on purpose: the public story is design engineering, best shown in a browser
- A card-first product proposal lives under `openspec/changes/reach-card-first-product/`
