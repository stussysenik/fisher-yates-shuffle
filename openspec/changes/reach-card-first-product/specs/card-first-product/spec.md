# Card-First Product Specification

## ADDED Requirements

### Requirement: Deterministic Trace Truth

The product MUST render Fisher-Yates state from one deterministic trace model.

#### Scenario: Reconstruct the same frame from the same seed

- **GIVEN** a seed input and frame index
- **WHEN** the product rebuilds the trace
- **THEN** the deck order, active indices, tracked-card position, and derived metrics match exactly

#### Scenario: Derive displayed statistics from trace state

- **GIVEN** a rendered frame
- **WHEN** the product shows parity, active frontier, swap distance, tracked-card position, or `j` history
- **THEN** those values come directly from the deterministic trace
- **AND** they do not rely on approximated or duplicated UI state

#### Scenario: Step backward without losing correctness

- **GIVEN** the operator has advanced multiple frames
- **WHEN** they step backward or scrub to an earlier frame
- **THEN** the deck and all overlays reconstruct that earlier state exactly

### Requirement: Card-First Mechanical Understanding

The cards MUST be the primary explanatory surface for the algorithm.

#### Scenario: See the mutable prefix and fixed suffix directly on the stage

- **GIVEN** any nonterminal frame
- **WHEN** the operator looks at the deck stage
- **THEN** the mutable prefix and fixed suffix are spatially legible on the cards themselves
- **AND** the operator does not need a separate panel to understand the frontier

#### Scenario: Read the active swap directly from card behavior

- **GIVEN** a frame with active indices `i` and `j`
- **WHEN** the operator advances or reverses a step
- **THEN** the stage shows what moved, from where, to where, and what is now fixed
- **AND** the explanation comes primarily from card movement and overlays rather than prose

#### Scenario: Track one card through the trace

- **GIVEN** a chosen card
- **WHEN** the operator follows it across frames
- **THEN** its rendered position history matches the deterministic trace exactly

### Requirement: One Synchronized Playhead

All views MUST remain tied to one shared step model.

#### Scenario: Scrub the playhead

- **GIVEN** the operator drags or clicks the step control
- **WHEN** the frame changes
- **THEN** deck stage, audit overlays, tracked-card history, and ledger stay synchronized

#### Scenario: Switch modes without changing meaning

- **GIVEN** the operator changes between `perform`, `audit`, and `mockup`
- **WHEN** the same seed and frame remain selected
- **THEN** the underlying trace state does not change
- **AND** only presentation density changes

### Requirement: Secondary Skin Architecture

Skins MUST remain subordinate to the algorithm.

#### Scenario: Change card renderer without changing semantics

- **GIVEN** the operator switches between skins
- **WHEN** the deck rerenders
- **THEN** positions, active indices, tracked state, and derived metrics remain unchanged
- **AND** only card material, silhouette, typography, and motion vocabulary vary

### Requirement: Mockup Mode

The product MUST provide a low-chrome presentation mode that still preserves step truth.

#### Scenario: Use mockup mode for a screenshot or presentation

- **GIVEN** the operator enters `mockup` mode
- **WHEN** they inspect the product or capture a frame
- **THEN** the cards dominate the composition
- **AND** only minimal seed, frame, and transport identity remain visible
- **AND** the product does not regress into a landing page

### Requirement: Exact Statistics And Data Integrity

The product MUST treat math trust as a feature, not a garnish.

#### Scenario: Validate a displayed statistic against the trace

- **GIVEN** a frame and its associated metric display
- **WHEN** a test or operator compares the display against the deterministic trace
- **THEN** the values match exactly

#### Scenario: Reject an inconsistent state

- **GIVEN** a bug or invalid state would cause the UI to render mismatched deck and statistic data
- **WHEN** tests or runtime checks encounter that inconsistency
- **THEN** the failure is explicit instead of silently rendering misleading output
