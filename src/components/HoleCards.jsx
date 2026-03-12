import PlayingCard from "./PlayingCard";

export default function HoleCards({ cards, size = "md" }) {
  if (!cards || cards.length === 0) return null;

  return (
    <div className="flex gap-1.5">
      {cards.map((card, i) => (
        <PlayingCard key={card} card={card} size={size} delay={i * 0.15} />
      ))}
    </div>
  );
}
