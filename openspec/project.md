# OpenSpec Project Context

## Table of Contents

- [Product Intent](#product-intent)
- [Canonical Boundaries](#canonical-boundaries)
- [Quality Standard](#quality-standard)
- [Evidence Rules](#evidence-rules)

## Product Intent

Build `fisher-yates-shuffle` as a card-first algorithm product where understanding emerges from behavior, frontier movement, and exact stepwise mechanics, not from dashboard copy or scattered widgets.

The product is not a card game and not a landing page.

It is a deterministic Fisher-Yates laboratory with:

- visible seeded replay
- frame-accurate step control
- mathematically trustworthy derived statistics
- card tracking that matches the trace exactly
- swappable card renderers that do not disturb the mechanism

## Canonical Boundaries

1. The trace engine is the source of truth.
2. The cards are the primary interface surface.
3. Skins may change card rendering, typography, and motion vocabulary, but they must not change trace semantics, layout logic, or statistics.
4. Derived statistics must be exact functions of trace state, not approximations or decorative summaries.
5. `perform`, `audit`, and `mockup` modes must share one playhead and one deterministic underlying state model.
6. OpenSpec is the planning layer, not a runtime dependency.

## Quality Standard

The quality bar is:

`math-trustworthy, spatially legible, visually intentional, and operationally boring`

For this repo, "Jane Street-level math + experience design engineering" means:

- the data is right
- the state is reproducible
- the interaction hierarchy is ruthless
- the cards teach the algorithm before the text does
- the interface avoids website chrome, tutorial fluff, and decorative abstraction

## Evidence Rules

Every meaningful OpenSpec slice should carry:

1. one focused automated test for trace or statistic correctness
2. one build or smoke command
3. one explicit failure-mode check
4. one docs update if the product surface changes
5. one visual verification pass against the card-first standard
