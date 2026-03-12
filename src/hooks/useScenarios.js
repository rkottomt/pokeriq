import { useState, useCallback, useMemo } from "react";
import { getNextScenario, gradeAnswer } from "../utils/scenarioEngine";
import { useProgress } from "../context/ProgressContext";

export function useScenarios(initialFilters = {}) {
  const { progress, recordAnswer } = useProgress();
  const [filters, setFilters] = useState({
    street: "All",
    difficulty: "All",
    concept: "All",
    ...initialFilters,
  });
  const [currentScenario, setCurrentScenario] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [result, setResult] = useState(null);
  const [handsThisSession, setHandsThisSession] = useState(0);

  const loadNextScenario = useCallback(() => {
    const scenario = getNextScenario({
      filters,
      recentIds: progress.recentScenarioIds,
      history: progress.answers,
    });
    setCurrentScenario(scenario);
    setSelectedAnswer(null);
    setResult(null);
  }, [filters, progress.recentScenarioIds, progress.answers]);

  const submitAnswer = useCallback(
    (optionIndex) => {
      if (!currentScenario || selectedAnswer !== null) return;
      setSelectedAnswer(optionIndex);
      const graded = gradeAnswer(currentScenario, optionIndex);
      setResult(graded);
      recordAnswer(graded);
      setHandsThisSession((prev) => prev + 1);
    },
    [currentScenario, selectedAnswer, recordAnswer]
  );

  const isBookmarked = useMemo(() => {
    if (!currentScenario) return false;
    return progress.bookmarks.includes(currentScenario.id);
  }, [currentScenario, progress.bookmarks]);

  return {
    filters,
    setFilters,
    currentScenario,
    selectedAnswer,
    result,
    handsThisSession,
    loadNextScenario,
    submitAnswer,
    isBookmarked,
  };
}
