import { describe, expect, it } from "vitest";
import { buildShuffleTrace } from "./shuffle";

describe("buildShuffleTrace", () => {
  it("produces a full permutation with complete position history", () => {
    const trace = buildShuffleTrace("design-engineering-52");
    const finalDeck = trace.frames.at(-1)?.deck ?? [];

    expect(trace.events).toHaveLength(51);
    expect(trace.frames).toHaveLength(52);
    expect(new Set(finalDeck)).toHaveLength(52);

    for (const path of Object.values(trace.positionsByCard)) {
      expect(path).toHaveLength(trace.frames.length);
    }
  });

  it("is deterministic for the same seed", () => {
    const first = buildShuffleTrace("quant-demo");
    const second = buildShuffleTrace("quant-demo");

    expect(first.numericSeed).toBe(second.numericSeed);
    expect(first.frames.at(-1)?.deck).toEqual(second.frames.at(-1)?.deck);
    expect(first.events.map((event) => [event.i, event.j])).toEqual(
      second.events.map((event) => [event.i, event.j]),
    );
  });

  it("locks the selected card into the current slot at every step", () => {
    const trace = buildShuffleTrace("visibility");

    for (const event of trace.events) {
      const frame = trace.frames[event.step];
      expect(frame.deck[event.i]).toBe(event.landedCardId);
      expect(frame.windowEnd).toBe(event.i === 1 ? -1 : event.i - 1);
      expect(frame.lockedStart).toBe(event.i === 1 ? 0 : event.i);
    }
  });
});
