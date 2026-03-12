import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { concepts } from "../data/concepts";
import { getDifficultyColor } from "../utils/formatters";
import { getScenarioById } from "../utils/scenarioEngine";
import PlayingCard from "./PlayingCard";
import { BookOpen, ChevronDown, ChevronUp, Dumbbell } from "lucide-react";

const CATEGORIES = [
  "Preflop Fundamentals",
  "Positional Awareness",
  "Bet Sizing Theory",
  "Bluffing & Semi-Bluffing",
  "Board Texture Reading",
  "Pot Odds & Equity",
  "Hand Reading",
  "Exploitative Adjustments",
];

export default function ConceptLibrary({ onPracticeConcept }) {
  const [expandedId, setExpandedId] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState("All");

  const filteredConcepts = categoryFilter === "All"
    ? concepts
    : concepts.filter((c) => c.category === categoryFilter);

  return (
    <div className="w-full max-w-3xl mx-auto px-4 pb-8">
      <div className="flex items-center gap-3 mb-6">
        <BookOpen size={24} className="text-amber-400" />
        <h2 className="text-xl font-bold text-white">Concept Library</h2>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setCategoryFilter("All")}
          className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
            categoryFilter === "All"
              ? "bg-amber-500/20 border-amber-500/50 text-amber-400"
              : "bg-[#0f2318] border-[#1a3a20] text-gray-400 hover:border-gray-500"
          }`}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
              categoryFilter === cat
                ? "bg-amber-500/20 border-amber-500/50 text-amber-400"
                : "bg-[#0f2318] border-[#1a3a20] text-gray-400 hover:border-gray-500"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Concept cards */}
      <div className="space-y-3">
        {filteredConcepts.map((concept) => {
          const isExpanded = expandedId === concept.id;
          const exampleScenario = concept.exampleScenarioId
            ? getScenarioById(concept.exampleScenarioId)
            : null;

          return (
            <div
              key={concept.id}
              className="rounded-xl bg-[#0f2318] border border-[#1a3a20] overflow-hidden"
            >
              <button
                onClick={() => setExpandedId(isExpanded ? null : concept.id)}
                className="w-full flex items-center gap-3 p-4 text-left hover:bg-[#132d1c] transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-white text-sm">{concept.title}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${getDifficultyColor(concept.difficulty)}`}>
                      {concept.difficulty}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400">{concept.category}</p>
                </div>
                {isExpanded ? (
                  <ChevronUp size={16} className="text-gray-400" />
                ) : (
                  <ChevronDown size={16} className="text-gray-400" />
                )}
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 space-y-4 border-t border-[#1a3a20] pt-4">
                      {/* Main content */}
                      <div className="prose prose-invert prose-sm max-w-none">
                        {concept.content.split("\n\n").map((para, i) => (
                          <p key={i} className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                            {para.split("**").map((segment, j) =>
                              j % 2 === 1 ? (
                                <strong key={j} className="text-white">{segment}</strong>
                              ) : (
                                segment
                              )
                            )}
                          </p>
                        ))}
                      </div>

                      {/* Key rules */}
                      <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                        <h4 className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2">
                          Key Rules
                        </h4>
                        <ul className="space-y-1">
                          {concept.keyRules.map((rule, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                              <span className="text-amber-400 mt-0.5">•</span>
                              {rule}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Example hand */}
                      {exampleScenario && (
                        <div className="p-3 rounded-lg bg-[#0a1a0f] border border-[#1a3a20]">
                          <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                            Example Hand
                          </h4>
                          <div className="flex items-center gap-3 mb-2">
                            <div className="flex gap-1">
                              {exampleScenario.heroCards.map((c) => (
                                <PlayingCard key={c} card={c} size="sm" delay={0} />
                              ))}
                            </div>
                            {exampleScenario.board.length > 0 && (
                              <>
                                <div className="w-px h-8 bg-gray-600" />
                                <div className="flex gap-1">
                                  {exampleScenario.board.map((c, i) => (
                                    <PlayingCard key={c + i} card={c} size="sm" delay={0} />
                                  ))}
                                </div>
                              </>
                            )}
                          </div>
                          <p className="text-xs text-gray-400">{exampleScenario.title}</p>
                        </div>
                      )}

                      {/* Practice button */}
                      {onPracticeConcept && (
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => onPracticeConcept(concept.title)}
                          className="flex items-center gap-2 w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-amber-500/20 to-amber-600/20 border border-amber-500/30 text-amber-400 text-sm font-semibold hover:border-amber-500/50 transition-colors"
                        >
                          <Dumbbell size={14} />
                          Practice This Concept
                        </motion.button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
