import { motion } from "framer-motion";
import { parseCard } from "../utils/cardRenderer";

export default function PlayingCard({ card, faceDown = false, size = "md", delay = 0 }) {
  const sizes = {
    sm: { w: "w-10", h: "h-14", text: "text-xs", suit: "text-[10px]" },
    md: { w: "w-14", h: "h-20", text: "text-base", suit: "text-sm" },
    lg: { w: "w-18", h: "h-26", text: "text-xl", suit: "text-lg" },
  };

  const s = sizes[size] || sizes.md;

  if (faceDown) {
    return (
      <motion.div
        initial={{ rotateY: 90, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay }}
        className={`${s.w} ${s.h} rounded-lg bg-gradient-to-br from-blue-800 to-blue-950 border border-blue-600/50 shadow-lg flex items-center justify-center`}
      >
        <div className="w-[70%] h-[80%] rounded border border-blue-500/30 bg-blue-900/50 flex items-center justify-center">
          <span className="text-blue-400/60 font-bold text-xs">IQ</span>
        </div>
      </motion.div>
    );
  }

  const parsed = parseCard(card);
  if (!parsed) return null;

  const isRed = parsed.suit.name === "hearts" || parsed.suit.name === "diamonds";
  const textColor = isRed ? "text-red-500" : "text-gray-900";

  return (
    <motion.div
      initial={{ rotateY: 90, opacity: 0, scale: 0.8 }}
      animate={{ rotateY: 0, opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay, type: "spring", stiffness: 200 }}
      className={`${s.w} ${s.h} rounded-lg bg-white shadow-lg border border-gray-200 flex flex-col items-center justify-center cursor-default select-none relative overflow-hidden`}
    >
      <div className={`absolute top-0.5 left-1 flex flex-col items-center leading-tight ${textColor}`}>
        <span className={`${s.text} font-bold`}>{parsed.rank}</span>
        <span className={`${s.suit} -mt-0.5`}>{parsed.suit.symbol}</span>
      </div>
      <span className={`${textColor} text-2xl ${size === "sm" ? "text-lg" : ""}`}>
        {parsed.suit.symbol}
      </span>
      <div className={`absolute bottom-0.5 right-1 flex flex-col items-center leading-tight rotate-180 ${textColor}`}>
        <span className={`${s.text} font-bold`}>{parsed.rank}</span>
        <span className={`${s.suit} -mt-0.5`}>{parsed.suit.symbol}</span>
      </div>
    </motion.div>
  );
}
