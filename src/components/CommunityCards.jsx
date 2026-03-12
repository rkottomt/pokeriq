import PlayingCard from "./PlayingCard";

export default function CommunityCards({ cards }) {
  if (!cards || cards.length === 0) {
    return (
      <div className="flex gap-2 items-center justify-center">
        <span className="text-sm text-gray-500 italic">Preflop — No board cards</span>
      </div>
    );
  }

  return (
    <div className="flex gap-2 items-center justify-center">
      {cards.map((card, i) => (
        <PlayingCard key={card + i} card={card} size="md" delay={i * 0.1} />
      ))}
    </div>
  );
}
