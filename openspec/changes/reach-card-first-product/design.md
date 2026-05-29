# Design: Card-First Product Roadmap

## Table of Contents

- [Guiding Principle](#guiding-principle)
- [Product Topology](#product-topology)
- [Phase Design](#phase-design)
- [Build Split](#build-split)
- [Exit Bar](#exit-bar)

## Guiding Principle

The correct end state is not "a prettier website about Fisher-Yates."

The correct end state is:

`a deterministic card instrument where the shuffle is understood from behavior, mechanics, and exact data`

That implies:

- cards before chrome
- one playhead before many modules
- frontier legibility before theme exploration
- exact trace math before aesthetic polish

## Product Topology

Keep one canonical mapping:

### 1. Deterministic Core

Primary files:

- `src/core/shuffle.ts`
- `src/core/cards.ts`

Responsibilities:

- produce deterministic step traces from seed input
- keep frame reconstruction exact
- expose derived statistics as pure functions of trace state

### 2. Card Stage

Primary files:

- `src/App.tsx`
- `src/styles.css`

Responsibilities:

- render the deck as the dominant surface
- encode frontier, tracked card, active swap, and fixed suffix directly on cards
- keep step understanding spatial, not textual

### 3. Overlay Controls

Primary files:

- `src/App.tsx`

Responsibilities:

- provide seed control, playhead control, and mode control
- stay visually subordinate to the deck stage
- avoid panel sprawl

### 4. Mode Model

Planned modes:

- `perform`
- `audit`
- `mockup`

Responsibilities:

- share one deterministic playhead
- vary chrome density without varying trace truth
- keep screenshot and portfolio mode from contaminating the audit mode

### 5. Renderer And Skin System

Primary files:

- `src/core/themes.ts`
- card-rendering portions of `src/App.tsx`

Responsibilities:

- change card material, silhouette, typography, and motion vocabulary
- never change algorithm semantics
- remain secondary to the stage composition

### 6. Evidence Layer

Primary files:

- `src/core/shuffle.test.ts`
- `README.md`
- `openspec/**/*`

Responsibilities:

- prove trace and statistics correctness
- keep the product thesis easy to find
- prevent a slide back into decorative dashboard work

## Phase Design

### Phase 0: Freeze The Definition

Owner lanes:

- `architect`
- `qa`

Required outputs:

- OpenSpec project context
- proposal, design, tasks, and spec delta
- README links to the canonical roadmap

Exit criteria:

- future work has one product definition to target
- no more redesign loops start from a vague brief

### Phase 1: Trace Truth And Statistic Integrity

Owner lanes:

- `core`
- `qa`

Required outputs:

- explicit deterministic PRNG and seed/frame reconstruction guarantees
- exact derived metrics for parity, active frontier, swap distance, tracked-card movement, and `j` history
- invariant tests for every frame
- failure checks for inconsistent or impossible trace state

Exit criteria:

- every displayed number is exact
- reopening a seed at a frame reproduces the same state without ambiguity

### Phase 2: Card-First Stage

Owner lanes:

- `experience`
- `core`

Required outputs:

- full-canvas or deck-dominant stage
- cards encode live prefix, fixed suffix, `i`, `j`, and tracked-card state directly
- edge-overlay transport and seed controls
- removal of website-style hero and side-panel hierarchy

Exit criteria:

- the cards dominate the viewport
- a first-time viewer can identify what moved and what is now fixed without reading surrounding text

### Phase 3: Step Mechanics As The Product

Owner lanes:

- `experience`
- `qa`

Required outputs:

- one synced playhead across deck, ledger, tracking, and code/audit surfaces
- explicit swap causality through ghosts, arrows, or transient overlays
- forward and backward stepping with no desynchronization
- a quieter `perform` mode and denser `audit` mode

Exit criteria:

- the step transition itself explains the algorithm
- users do not have to assemble understanding from scattered modules

### Phase 4: Renderer Architecture And Mockup Mode

Owner lanes:

- `visual`
- `experience`

Required outputs:

- renderer-only skin architecture
- screenshot-ready `mockup` mode
- five skins that share one composition model
- reduced-motion behavior that preserves comprehension

Exit criteria:

- skin changes feel like card-renderer swaps, not whole-page redesigns
- mockup mode is visually strong without becoming a landing page

### Phase 5: Product Hardening

Owner lanes:

- `qa`
- `experience`
- `core`

Required outputs:

- responsive behavior that preserves spatial truth
- build and smoke verification for all modes
- one visual checklist against the card-first standard
- README and demo framing updated to match the product

Exit criteria:

- the product is credible as a serious public artifact, not just an interesting experiment

## Build Split

Use this default split for future work:

1. `architect`
   - maintain OpenSpec and README framing
2. `core`
   - own deterministic trace, statistics, and invariants
3. `experience`
   - own stage composition, playhead sync, and interaction hierarchy
4. `visual`
   - own card renderers, motion vocabulary, and mockup mode
5. `qa`
   - own regression checks, smoke passes, and failure-mode verification

## Exit Bar

Call the product direction successful only when all of these are true:

1. the cards, not the chrome, teach the algorithm
2. every displayed metric is exact and trace-derived
3. one playhead controls every relevant surface
4. `perform`, `audit`, and `mockup` modes share one deterministic underlying model
5. changing skins never changes meaning
6. the repo can explain its product shape in one hop through OpenSpec
