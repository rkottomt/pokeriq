import { motion } from "framer-motion";

const ACTION_COLORS = {
  fold: "from-gray-600 to-gray-700 hover:from-gray-500 hover:to-gray-600 border-gray-500/50",
  check: "from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 border-blue-500/50",
  call: "from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 border-emerald-500/50",
  bet: "from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 border-amber-500/50",
  raise: "from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 border-red-500/50",
};

function getActionColor(action) {
  const lower = action.toLowerCase();
  for (const [key, value] of Object.entries(ACTION_COLORS)) {
    if (lower.includes(key)) return value;
  }
  return ACTION_COLORS.call;
}

export default function ActionPanel({ options, onSelect, disabled, selectedIndex, result }) {
  if (!options) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl mx-auto">
      {options.map((option, index) => {
        const isSelected = selectedIndex === index;
        const isCorrect = option.isCorrect;
        const showResult = result !== null;

        let borderClass = "";
        if (showResult) {
          if (isCorrect) borderClass = "ring-2 ring-emerald-400 border-emerald-400";
          else if (isSelected && !isCorrect) borderClass = "ring-2 ring-red-400 border-red-400";
          else borderClass = "opacity-50";
        }

        return (
          <motion.button
            key={index}
            whileHover={!disabled ? { scale: 1.03 } : {}}
            whileTap={!disabled ? { scale: 0.97 } : {}}
            onClick={() => !disabled && onSelect(index)}
            disabled={disabled}
            className={`relative px-5 py-4 rounded-xl bg-gradient-to-b border text-white font-semibold text-sm transition-all shadow-lg ${
              !showResult ? getActionColor(option.action) : "from-gray-700 to-gray-800 border-gray-600/50"
            } ${borderClass} ${
              disabled ? "cursor-default" : "cursor-pointer active:scale-95"
            }`}
          >
            <span className="block text-base">{option.label}</span>
            {showResult && isCorrect && (
              <span className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">✓</span>
            )}
            {showResult && isSelected && !isCorrect && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">✗</span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
