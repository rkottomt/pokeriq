import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScenarios } from "../hooks/useScenarios";
import PokerTable from "./PokerTable";
import ScenarioHeader from "./ScenarioHeader";
import ActionPanel from "./ActionPanel";
import ResultPanel from "./ResultPanel";
import { getAllConcepts, getAllStreets, getAllDifficulties } from "../utils/scenarioEngine";
import { RefreshCw, Filter } from "lucide-react";
import { useState } from "react";

export default function TrainingMode({ initialConcept }) {
  const {
    filters,
    setFilters,
    currentScenario,
    selectedAnswer,
    result,
    loadNextScenario,
    submitAnswer,
    isBookmarked,
  } = useScenarios(initialConcept ? { concept: initialConcept } : {});

  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    loadNextScenario();
  }, []);

  useEffect(() => {
    if (initialConcept) {
      setFilters(f => ({ ...f, concept: initialConcept }));
    }
  }, [initialConcept]);

  const handleNext = useCallback(() => {
    loadNextScenario();
  }, [loadNextScenario]);

  const concepts = getAllConcepts();
  const streets = getAllStreets();
  const difficulties = getAllDifficulties();

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-8">
      {/* Filter toggle */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">Training Mode</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0f2318] border border-[#1a3a20] text-sm text-gray-300 hover:border-amber-500/50 transition-colors"
          >
            <Filter size={14} />
            Filters
          </button>
          <button
            onClick={handleNext}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0f2318] border border-[#1a3a20] text-sm text-gray-300 hover:border-amber-500/50 transition-colors"
          >
            <RefreshCw size={14} />
            Skip
          </button>
        </div>
      </div>

      {/* Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mb-4"
          >
            <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-[#0f2318] border border-[#1a3a20]">
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Street</label>
                <select
                  value={filters.street}
                  onChange={(e) => setFilters({ ...filters, street: e.target.value })}
                  className="w-full bg-[#0a1a0f] border border-[#1a3a20] rounded-lg px-2 py-1.5 text-sm text-white focus:outline-none focus:border-amber-500/50"
                >
                  <option value="All">All Streets</option>
                  {streets.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Difficulty</label>
                <select
                  value={filters.difficulty}
                  onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
                  className="w-full bg-[#0a1a0f] border border-[#1a3a20] rounded-lg px-2 py-1.5 text-sm text-white focus:outline-none focus:border-amber-500/50"
                >
                  <option value="All">All Levels</option>
                  {difficulties.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Concept</label>
                <select
                  value={filters.concept}
                  onChange={(e) => setFilters({ ...filters, concept: e.target.value })}
                  className="w-full bg-[#0a1a0f] border border-[#1a3a20] rounded-lg px-2 py-1.5 text-sm text-white focus:outline-none focus:border-amber-500/50"
                >
                  <option value="All">All Concepts</option>
                  {concepts.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {currentScenario && (
          <motion.div
            key={currentScenario.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {/* Scenario header */}
            <ScenarioHeader scenario={currentScenario} />

            {/* Title */}
            <h3 className="text-lg font-bold text-white mb-4 text-center">
              {currentScenario.title}
            </h3>

            {/* Poker table */}
            <div className="mb-8">
              <PokerTable scenario={currentScenario} />
            </div>

            {/* Action panel */}
            <ActionPanel
              options={currentScenario.options}
              onSelect={submitAnswer}
              disabled={selectedAnswer !== null}
              selectedIndex={selectedAnswer}
              result={result}
            />

            {/* Result panel */}
            <AnimatePresence>
              {result && (
                <ResultPanel
                  scenario={currentScenario}
                  result={result}
                  onNext={handleNext}
                  isBookmarked={isBookmarked}
                />
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
