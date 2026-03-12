import { motion } from "framer-motion";
import { getGradeInfo } from "../utils/formatters";
import { useProgress } from "../context/ProgressContext";
import { Bookmark, BookmarkCheck, ArrowRight } from "lucide-react";

export default function ResultPanel({ scenario, result, onNext, isBookmarked }) {
  const { toggleBookmark } = useProgress();

  if (!result || !scenario) return null;

  const grade = getGradeInfo(result.grade);
  const correctOption = scenario.options.find((o) => o.isCorrect);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, type: "spring", stiffness: 120 }}
      className="w-full max-w-2xl mx-auto mt-6 space-y-4"
    >
      {/* Grade badge */}
      <div className={`flex items-center gap-3 p-4 rounded-xl border ${grade.bg} ${grade.border}`}>
        <span className="text-3xl">{grade.emoji}</span>
        <div>
          <h3 className={`font-bold text-lg ${grade.color}`}>
            {grade.label}
          </h3>
          {!result.isCorrect && correctOption && (
            <p className="text-sm text-gray-400">
              Correct answer: <span className="text-emerald-400 font-semibold">{correctOption.label}</span>
            </p>
          )}
        </div>
      </div>

      {/* Explanation */}
      <div className="p-4 rounded-xl bg-[#0f2318] border border-[#1a3a20]">
        <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-2">Explanation</h4>
        <p className="text-gray-300 text-sm leading-relaxed">{scenario.explanation}</p>
      </div>

      {/* Key concept */}
      <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
        <h4 className="text-sm font-semibold text-amber-400 uppercase tracking-wider mb-2">
          Key Concept
        </h4>
        <p className="text-gray-300 text-sm leading-relaxed">
          {scenario.keyConceptExplained}
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onNext}
          className="flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold text-sm hover:from-amber-400 hover:to-amber-500 transition-all shadow-lg shadow-amber-500/20"
        >
          Next Hand <ArrowRight size={16} />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => toggleBookmark(scenario.id)}
          className={`py-3 px-4 rounded-xl border transition-all ${
            isBookmarked
              ? "bg-amber-500/20 border-amber-500/50 text-amber-400"
              : "bg-gray-800/50 border-gray-600/50 text-gray-400 hover:text-amber-400 hover:border-amber-500/50"
          }`}
        >
          {isBookmarked ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
        </motion.button>
      </div>
    </motion.div>
  );
}
