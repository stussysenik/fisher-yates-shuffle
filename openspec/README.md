# OpenSpec Layer

OpenSpec is the planning and specification layer for `fisher-yates-shuffle`.

## Table of Contents

- [Purpose](#purpose)
- [Directory Layout](#directory-layout)
- [Current Change Set](#current-change-set)
- [How It Maps To Implementation](#how-it-maps-to-implementation)

## Purpose

Use OpenSpec to define what this product is supposed to become before more design or implementation churn lands.

This repo does not currently suffer from an algorithm gap. It suffers from a product-shape gap.

OpenSpec is the canonical place to define:

- product thesis
- design boundaries
- requirement deltas
- executable task phases

## Directory Layout

- `project.md` defines repo-wide OpenSpec constraints and quality rules.
- `changes/` contains active change sets.
- `changes/reach-card-first-product/` is the current canonical roadmap from the current dashboard-like demo to a card-first product.

## Current Change Set

The active roadmap is:

- [`changes/reach-card-first-product/proposal.md`](./changes/reach-card-first-product/proposal.md)
- [`changes/reach-card-first-product/design.md`](./changes/reach-card-first-product/design.md)
- [`changes/reach-card-first-product/tasks.md`](./changes/reach-card-first-product/tasks.md)
- [`changes/reach-card-first-product/specs/card-first-product/spec.md`](./changes/reach-card-first-product/specs/card-first-product/spec.md)

## How It Maps To Implementation

- OpenSpec defines the product and exit bar.
- `src/core/*` remains the trace and card truth.
- `src/App.tsx` and `src/styles.css` become the implementation surface for the approved product shape.
- tests prove trace and statistic correctness before visual polish is trusted.
