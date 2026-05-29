# Proposal: Reach A Card-First Product

## Table of Contents

- [Why](#why)
- [Current State](#current-state)
- [Target State](#target-state)
- [Phase Overview](#phase-overview)
- [Non-Goals](#non-goals)
- [Success Criteria](#success-criteria)

## Why

The current repo already contains a working deterministic Fisher-Yates engine, card metadata, seeded replay, and a thin NVIDIA NIM wrapper for external critique.

What it does not yet contain is the correct product shape.

The current UI still reads as a website or control dashboard with cards embedded inside it. That is the wrong hierarchy. A serious operator should understand the shuffle from card behavior and mechanics directly, not by stitching meaning together from surrounding chrome.

This change set defines the path from "working demo" to "card-first product."

## Current State

The repo already has:

- deterministic seeded Fisher-Yates trace generation
- forward and backward stepping
- exact per-card position history
- switchable card skins
- basic operator controls and statistic readouts
- local `pi` access to Kimi through NVIDIA NIM

The main current failures are product-shape failures:

- cards sit inside panel chrome instead of owning the experience
- understanding is split across controls, metrics, and side modules
- step behavior is not yet the primary teaching mechanism
- skins still compete visually with the algorithm itself
- the interface is inspectable, but not yet appreciable

## Target State

Card-first product quality means:

- the deck is the stage
- the frontier between mutable and fixed regions is spatially obvious
- the active swap is readable from card movement and overlays alone
- every statistic shown can be derived exactly from the deterministic trace
- one global playhead controls all surfaces
- `mockup` mode is presentation-ready without turning into a marketing page
- skin changes feel like renderer swaps, not page-theme swaps

## Phase Overview

### Phase 0: Freeze The Product Definition

- Land the OpenSpec layer.
- Define the card-first bar explicitly.
- Stop further dashboard-like drift.

### Phase 1: Trace Truth And Statistic Integrity

- Lock deterministic trace semantics.
- Prove seed and frame reproducibility.
- Make every displayed metric trace-derived and testable.

### Phase 2: Card-First Stage

- Replace website composition with a full-canvas deck stage.
- Make the cards encode mutable region, fixed region, `i`, `j`, tracked card, and last swap.
- Push controls to edge overlays.

### Phase 3: Step Mechanics As The Product

- Make stepping the main act.
- Sync playhead, ledger, tracking, and frontier.
- Show swap causality through motion, ghosts, and overlays instead of explanatory prose.

### Phase 4: Renderer Architecture And Mockup Mode

- Refactor skins into renderer-only swaps.
- Add `mockup` mode with minimal chrome and screenshot-ready composition.
- Keep `audit` mode exact and dense.

### Phase 5: Product Hardening

- Validate responsiveness without breaking spatial truth.
- Tighten reduced-motion handling.
- Add visual verification and regression checks for card-first behavior.

## Non-Goals

- building a generic dashboard for algorithm demos
- teaching randomness through hand-wavy marketing copy
- making skins more important than mechanics
- approximating statistics when exact derivation is possible
- turning the project into a game or collectible-card toy
- language or framework churn on the critical path

## Success Criteria

This change set is successful when:

1. the repo has one canonical product roadmap
2. the product standard is card-first instead of panel-first
3. trace correctness and displayed statistics are explicitly tied together
4. future work can execute against a clear phase plan instead of ad hoc redesigns
5. the next implementation pass has concrete requirements for `perform`, `audit`, and `mockup` modes
