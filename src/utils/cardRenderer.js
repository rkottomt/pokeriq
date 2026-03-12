const SUIT_MAP = {
  h: { symbol: "♥", color: "#ef4444", name: "hearts" },
  d: { symbol: "♦", color: "#ef4444", name: "diamonds" },
  c: { symbol: "♣", color: "#1a1a2e", name: "clubs" },
  s: { symbol: "♠", color: "#1a1a2e", name: "spades" },
};

const RANK_MAP = {
  A: "A", K: "K", Q: "Q", J: "J", T: "10",
  "9": "9", "8": "8", "7": "7", "6": "6", "5": "5",
  "4": "4", "3": "3", "2": "2",
};

export function parseCard(cardStr) {
  if (!cardStr || cardStr.length < 2) return null;
  const rank = cardStr[0];
  const suit = cardStr[1];
  return {
    rank: RANK_MAP[rank] || rank,
    suit: SUIT_MAP[suit] || SUIT_MAP.s,
    raw: cardStr,
  };
}

export function getSuitColor(suit) {
  return SUIT_MAP[suit]?.color || "#1a1a2e";
}

export function getSuitSymbol(suit) {
  return SUIT_MAP[suit]?.symbol || "?";
}

export function isRedSuit(suit) {
  return suit === "h" || suit === "d";
}

export function formatCardDisplay(cardStr) {
  const card = parseCard(cardStr);
  if (!card) return "";
  return `${card.rank}${card.suit.symbol}`;
}
