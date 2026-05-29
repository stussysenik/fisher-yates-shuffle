export type SuitId = "spades" | "hearts" | "diamonds" | "clubs";
export type CardId = `${string}-${string}`;

export type Card = {
  id: CardId;
  rank: string;
  rankName: string;
  suit: SuitId;
  suitName: string;
  suitSymbol: string;
  shortLabel: string;
  label: string;
  color: "red" | "black";
};

const SUITS = [
  { id: "spades", name: "Spades", symbol: "♠", color: "black" },
  { id: "hearts", name: "Hearts", symbol: "♥", color: "red" },
  { id: "diamonds", name: "Diamonds", symbol: "♦", color: "red" },
  { id: "clubs", name: "Clubs", symbol: "♣", color: "black" },
] as const satisfies ReadonlyArray<{
  id: SuitId;
  name: string;
  symbol: string;
  color: "red" | "black";
}>;

const RANKS = [
  { short: "A", name: "Ace" },
  { short: "2", name: "Two" },
  { short: "3", name: "Three" },
  { short: "4", name: "Four" },
  { short: "5", name: "Five" },
  { short: "6", name: "Six" },
  { short: "7", name: "Seven" },
  { short: "8", name: "Eight" },
  { short: "9", name: "Nine" },
  { short: "10", name: "Ten" },
  { short: "J", name: "Jack" },
  { short: "Q", name: "Queen" },
  { short: "K", name: "King" },
] as const;

export const createDeck = (): Card[] =>
  SUITS.flatMap((suit) =>
    RANKS.map((rank) => ({
      id: `${rank.short}-${suit.id}`,
      rank: rank.short,
      rankName: rank.name,
      suit: suit.id,
      suitName: suit.name,
      suitSymbol: suit.symbol,
      shortLabel: `${rank.short}${suit.symbol}`,
      label: `${rank.name} of ${suit.name}`,
      color: suit.color,
    })),
  );

export const cardLookupFromDeck = (deck: Card[]) =>
  Object.fromEntries(deck.map((card) => [card.id, card])) as Record<CardId, Card>;
