import { motion } from "framer-motion";
import HoleCards from "./HoleCards";
import CommunityCards from "./CommunityCards";
import { formatBB } from "../utils/formatters";

const POSITIONS_6MAX = [
  { id: "BTN", label: "BTN", x: 80, y: 70, angle: 0 },
  { id: "SB", label: "SB", x: 30, y: 60, angle: 0 },
  { id: "BB", label: "BB", x: 15, y: 35, angle: 0 },
  { id: "UTG", label: "UTG", x: 30, y: 10, angle: 0 },
  { id: "HJ", label: "HJ", x: 60, y: 5, angle: 0 },
  { id: "CO", label: "CO", x: 80, y: 25, angle: 0 },
];

export default function PokerTable({ scenario }) {
  if (!scenario) return null;

  const heroPos = scenario.position;
  const villainPos = scenario.villainPosition;

  return (
    <div className="relative w-full max-w-2xl mx-auto aspect-[2/1.1] select-none">
      {/* Felt table */}
      <div className="absolute inset-0 rounded-[50%] bg-gradient-to-b from-[#1a4a25] to-[#0f2e18] border-[6px] border-[#2a1a0a] shadow-[inset_0_0_60px_rgba(0,0,0,0.5),0_4px_20px_rgba(0,0,0,0.5)]" />

      {/* Table rail */}
      <div className="absolute inset-[-3px] rounded-[50%] border-[3px] border-[#3a2a1a]/60 pointer-events-none" />

      {/* Center pot */}
      <div className="absolute top-[28%] left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10">
        <div className="flex items-center gap-1.5 bg-black/40 rounded-full px-3 py-1 backdrop-blur-sm">
          <div className="w-4 h-4 rounded-full bg-gradient-to-b from-amber-400 to-amber-600 border border-amber-300/50 flex items-center justify-center">
            <span className="text-[6px] font-bold text-amber-900">$</span>
          </div>
          <span className="text-amber-400 font-bold text-sm">
            Pot: {formatBB(scenario.potSize)}
          </span>
        </div>
      </div>

      {/* Community cards */}
      <div className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <CommunityCards cards={scenario.board} />
      </div>

      {/* Position seats */}
      {POSITIONS_6MAX.map((pos) => {
        const isHero = pos.id === heroPos;
        const isVillain = pos.id === villainPos;
        const isActive = isHero || isVillain;

        return (
          <div
            key={pos.id}
            className="absolute"
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            {/* Villain speech bubble */}
            {isVillain && scenario.villainAction && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap bg-gray-800/90 border border-gray-600/50 text-xs text-gray-200 rounded-lg px-2.5 py-1 backdrop-blur-sm z-20"
              >
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-800/90 border-r border-b border-gray-600/50 rotate-45" />
                {scenario.villainAction}
              </motion.div>
            )}

            {/* Seat */}
            <div
              className={`flex flex-col items-center gap-0.5 ${
                isActive ? "opacity-100" : "opacity-40"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                  isHero
                    ? "bg-amber-500/20 border-amber-500 text-amber-400"
                    : isVillain
                    ? "bg-red-500/20 border-red-500/60 text-red-400"
                    : "bg-gray-700/50 border-gray-600/30 text-gray-500"
                }`}
              >
                {isHero ? "You" : pos.label}
              </div>
              {isActive && (
                <span className="text-[10px] text-gray-400">
                  {formatBB(scenario.effectiveStack)}
                </span>
              )}
            </div>

            {/* Hero cards */}
            {isHero && (
              <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 z-20">
                <HoleCards cards={scenario.heroCards} size="sm" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
