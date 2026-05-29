import { createDeck, type Card, type CardId } from "./cards";

export type Scenario = {
  label: string;
  description: string;
  expectedOutcome: string;
};

export type ShuffleEvent = {
  step: number;
  i: number;
  j: number;
  distance: number;
  windowStart: number;
  windowEnd: number;
  isSelfSwap: boolean;
  anchorCardId: CardId;
  selectedCardId: CardId;
  landedCardId: CardId;
  displacedCardId: CardId;
  scenario: Scenario;
};

export type ShuffleFrame = {
  index: number;
  deck: CardId[];
  positions: Record<CardId, number>;
  windowEnd: number;
  lockedStart: number;
};

export type ShuffleTrace = {
  seedInput: string;
  numericSeed: number;
  cards: Card[];
  events: ShuffleEvent[];
  frames: ShuffleFrame[];
  positionsByCard: Record<CardId, number[]>;
};

const hashSeed = (seedInput: string) => {
  let hash = 2166136261;

  for (const character of seedInput) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
};

const mulberry32 = (seed: number) => {
  let state = seed;

  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
};

const positionsFromDeck = (deck: CardId[]) =>
  Object.fromEntries(deck.map((cardId, index) => [cardId, index])) as Record<
    CardId,
    number
  >;

const buildScenario = (
  cardsById: Record<CardId, Card>,
  step: number,
  i: number,
  j: number,
  selectedCardId: CardId,
  isSelfSwap: boolean,
): Scenario => {
  const selectedCard = cardsById[selectedCardId];
  const distance = Math.abs(i - j);

  if (step === 1) {
    return {
      label: "First lock",
      description:
        "The shuffle starts by choosing one card from the full deck and freezing it at the tail.",
      expectedOutcome: `${selectedCard.shortLabel} is fixed at slot ${i}. The live window contracts to slots 0-${i - 1}.`,
    };
  }

  if (isSelfSwap) {
    return {
      label: "Self-swap checkpoint",
      description:
        "Random choice can land on the current slot. The algorithm still advances because the slot becomes fixed.",
      expectedOutcome: `${selectedCard.shortLabel} stays in place and slot ${i} still becomes final.`,
    };
  }

  if (j === 0) {
    return {
      label: "Top-card extraction",
      description:
        "The random picker reached all the way to the head of the live window and pulled that card to the tail of the active range.",
      expectedOutcome: `${selectedCard.shortLabel} leaves slot 0 and becomes permanent at slot ${i}.`,
    };
  }

  if (distance >= 20) {
    return {
      label: "Cross-deck reach",
      description:
        "A long-span swap makes the mechanics obvious because the selected card travels across a large portion of the deck.",
      expectedOutcome: `${selectedCard.shortLabel} crosses ${distance} slots before the window shrinks again.`,
    };
  }

  if (distance <= 3) {
    return {
      label: "Tight correction",
      description:
        "A short local exchange refines the near-tail ordering without a dramatic jump.",
      expectedOutcome: `${selectedCard.shortLabel} lands at slot ${i} after only a short hop.`,
    };
  }

  return {
    label: "Mid-span exchange",
    description:
      "The card comes from inside the active window rather than the very top or the current slot.",
    expectedOutcome: `${selectedCard.shortLabel} locks into slot ${i} and the algorithm continues on 0-${i - 1}.`,
  };
};

export const buildShuffleTrace = (seedInput: string): ShuffleTrace => {
  const normalizedSeed = seedInput.trim() || "design-engineering-52";
  const cards = createDeck();
  const cardsById = Object.fromEntries(
    cards.map((card) => [card.id, card]),
  ) as Record<CardId, Card>;
  const numericSeed = hashSeed(normalizedSeed);
  const random = mulberry32(numericSeed);
  const deck = cards.map((card) => card.id);
  const positionsByCard = Object.fromEntries(
    deck.map((cardId, index) => [cardId, [index]]),
  ) as Record<CardId, number[]>;
  const frames: ShuffleFrame[] = [
    {
      index: 0,
      deck: [...deck],
      positions: positionsFromDeck(deck),
      windowEnd: deck.length - 1,
      lockedStart: deck.length,
    },
  ];
  const events: ShuffleEvent[] = [];

  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const beforeDeck = [...deck];
    const anchorCardId = beforeDeck[i];
    const selectedCardId = beforeDeck[j];

    [deck[i], deck[j]] = [deck[j], deck[i]];

    const landedCardId = deck[i];
    const displacedCardId = deck[j];
    const isSelfSwap = i === j;
    const step = events.length + 1;

    events.push({
      step,
      i,
      j,
      distance: Math.abs(i - j),
      windowStart: 0,
      windowEnd: i,
      isSelfSwap,
      anchorCardId,
      selectedCardId,
      landedCardId,
      displacedCardId,
      scenario: buildScenario(
        cardsById,
        step,
        i,
        j,
        selectedCardId,
        isSelfSwap,
      ),
    });

    const positions = positionsFromDeck(deck);

    for (const cardId of deck) {
      positionsByCard[cardId].push(positions[cardId]);
    }

    frames.push({
      index: step,
      deck: [...deck],
      positions,
      windowEnd: i === 1 ? -1 : i - 1,
      lockedStart: i === 1 ? 0 : i,
    });
  }

  return {
    seedInput: normalizedSeed,
    numericSeed,
    cards,
    events,
    frames,
    positionsByCard,
  };
};
