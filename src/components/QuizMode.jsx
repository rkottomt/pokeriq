import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getQuizScenarios, gradeAnswer, getAllConcepts, getAllStreets, getAllDifficulties } from "../utils/scenarioEngine";
import { useProgress } from "../context/ProgressContext";
import { getGradeInfo, getQuizGrade } from "../utils/formatters";
import PokerTable from "./PokerTable";
import ScenarioHeader from "./ScenarioHeader";
import ActionPanel from "./ActionPanel";
import PlayingCard from "./PlayingCard";
import { Clock, Play, RotateCcw, ChevronDown, ChevronUp } from "lucide-react";

function QuizSetup({ onStart }) {
  const [filters, setFilters] = useState({ street: "All", difficulty: "All", concept: "All" });
  const concepts = getAllConcepts();
  const streets = getAllStreets();
  const difficulties = getAllDifficulties();

  return (
    <div className="max-w-lg mx-auto text-center space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Quiz Mode</h2>
        <p className="text-gray-400 text-sm">10 rapid-fire questions. 30 seconds each. No explanations until the end.</p>
      </div>

      <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-[#0f2318] border border-[#1a3a20]">
        <div>
          <label className="text-xs text-gray-400 mb-1 block">Street</label>
          <select
            value={filters.street}
            onChange={(e) => setFilters({ ...filters, street: e.target.value })}
            className="w-full bg-[#0a1a0f] border border-[#1a3a20] rounded-lg px-2 py-1.5 text-sm text-white focus:outline-none focus:border-amber-500/50"
          >
            <option value="All">All</option>
            {streets.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-gray-400 mb-1 block">Difficulty</label>
          <select
            value={filters.difficulty}
            onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
            className="w-full bg-[#0a1a0f] border border-[#1a3a20] rounded-lg px-2 py-1.5 text-sm text-white focus:outline-none focus:border-amber-500/50"
          >
            <option value="All">All</option>
            {difficulties.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-gray-400 mb-1 block">Concept</label>
          <select
            value={filters.concept}
            onChange={(e) => setFilters({ ...filters, concept: e.target.value })}
            className="w-full bg-[#0a1a0f] border border-[#1a3a20] rounded-lg px-2 py-1.5 text-sm text-white focus:outline-none focus:border-amber-500/50"
          >
            <option value="All">All</option>
            {concepts.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => onStart(filters)}
        className="flex items-center justify-center gap-2 mx-auto py-3 px-8 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold hover:from-amber-400 hover:to-amber-500 transition-all shadow-lg shadow-amber-500/20"
      >
        <Play size={18} /> Start Quiz
      </motion.button>
    </div>
  );
}

function TimerRing({ timeLeft, totalTime }) {
  const progress = timeLeft / totalTime;
  const circumference = 2 * Math.PI * 22;
  const strokeDashoffset = circumference * (1 - progress);
  const color = timeLeft <= 5 ? "#ef4444" : timeLeft <= 10 ? "#f59e0b" : "#10b981";

  return (
    <div className="relative w-14 h-14 flex items-center justify-center">
      <svg className="w-14 h-14 -rotate-90" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="22" fill="none" stroke="#1a3a20" strokeWidth="3" />
        <circle
          cx="24" cy="24" r="22" fill="none"
          stroke={color} strokeWidth="3" strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 linear"
        />
      </svg>
      <span className="absolute text-sm font-bold" style={{ color }}>{timeLeft}</span>
    </div>
  );
}

function QuizReview({ results, scenarios, score, onRestart }) {
  const [expanded, setExpanded] = useState(null);
  const quizGrade = getQuizGrade(score);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <span className="text-5xl">{quizGrade.emoji}</span>
        <h2 className="text-2xl font-bold text-white">
          {score}/10 — <span className={quizGrade.color}>{quizGrade.label}</span>
        </h2>
      </div>

      <div className="space-y-3">
        {results.map((result, i) => {
          const scenario = scenarios[i];
          const grade = getGradeInfo(result.grade);
          const isExpanded = expanded === i;

          return (
            <div key={i} className="rounded-xl bg-[#0f2318] border border-[#1a3a20] overflow-hidden">
              <button
                onClick={() => setExpanded(isExpanded ? null : i)}
                className="w-full flex items-center gap-3 p-3 text-left"
              >
                <span className={`text-sm font-mono ${result.isCorrect ? "text-emerald-400" : "text-red-400"}`}>
                  Q{i + 1}
                </span>
                <span className="text-sm text-white flex-1 truncate">{scenario.title}</span>
                <span className="text-lg">{grade.emoji}</span>
                {isExpanded ? <ChevronUp size={14} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
              </button>
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-3 pb-3 space-y-2 border-t border-[#1a3a20] pt-2">
                      <div className="flex gap-1.5 mb-2">
                        {scenario.heroCards.map((c) => <PlayingCard key={c} card={c} size="sm" delay={0} />)}
                        {scenario.board.length > 0 && (
                          <>
                            <div className="w-px bg-gray-600 mx-1" />
                            {scenario.board.map((c, j) => <PlayingCard key={c + j} card={c} size="sm" delay={0} />)}
                          </>
                        )}
                      </div>
                      <p className="text-xs text-gray-400">
                        You selected: <span className={result.isCorrect ? "text-emerald-400" : "text-red-400"}>{result.selectedOption.label}</span>
                        {!result.isCorrect && (
                          <> | Correct: <span className="text-emerald-400">{scenario.options.find(o => o.isCorrect)?.label}</span></>
                        )}
                      </p>
                      <p className="text-xs text-gray-300 leading-relaxed">{scenario.explanation}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onRestart}
          className="flex items-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold hover:from-amber-400 hover:to-amber-500 transition-all shadow-lg shadow-amber-500/20"
        >
          <RotateCcw size={16} /> New Quiz
        </motion.button>
      </div>
    </div>
  );
}

export default function QuizMode() {
  const { recordAnswer, recordQuizSession } = useProgress();
  const [phase, setPhase] = useState("setup");
  const [scenarios, setScenarios] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const timerRef = useRef(null);
  const startTimeRef = useRef(null);

  const currentScenario = scenarios[currentIndex];

  const stopTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const handleStart = useCallback((filters) => {
    const quizScenarios = getQuizScenarios({ count: 10, filters });
    setScenarios(quizScenarios);
    setCurrentIndex(0);
    setResults([]);
    setScore(0);
    setTimeLeft(30);
    setSelectedAnswer(null);
    setPhase("playing");
    startTimeRef.current = Date.now();
  }, []);

  const advanceQuestion = useCallback(() => {
    if (currentIndex >= scenarios.length - 1) {
      stopTimer();
      const totalTime = Math.round((Date.now() - startTimeRef.current) / 1000);
      recordQuizSession({
        date: new Date().toISOString(),
        score,
        totalQuestions: scenarios.length,
        results,
        timeSpent: totalTime,
      });
      setPhase("review");
    } else {
      setCurrentIndex((prev) => prev + 1);
      setTimeLeft(30);
      setSelectedAnswer(null);
    }
  }, [currentIndex, scenarios.length, score, results, stopTimer, recordQuizSession]);

  const handleAnswer = useCallback(
    (optionIndex) => {
      if (selectedAnswer !== null || !currentScenario) return;
      setSelectedAnswer(optionIndex);
      stopTimer();

      const graded = gradeAnswer(currentScenario, optionIndex);
      recordAnswer(graded);
      setResults((prev) => [...prev, graded]);
      if (graded.isCorrect) setScore((prev) => prev + 1);

      setTimeout(advanceQuestion, 800);
    },
    [selectedAnswer, currentScenario, stopTimer, advanceQuestion, recordAnswer]
  );

  useEffect(() => {
    if (phase !== "playing") return;
    stopTimer();
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          stopTimer();
          if (selectedAnswer === null) {
            const missed = gradeAnswer(currentScenario, 0);
            missed.grade = "Blunder";
            missed.isCorrect = false;
            setResults((prev) => [...prev, missed]);
            setTimeout(advanceQuestion, 500);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return stopTimer;
  }, [phase, currentIndex]);

  if (phase === "setup") return <QuizSetup onStart={handleStart} />;

  if (phase === "review") {
    return <QuizReview results={results} scenarios={scenarios} score={score} onRestart={() => setPhase("setup")} />;
  }

  if (!currentScenario) return null;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-8">
      {/* Quiz header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <TimerRing timeLeft={timeLeft} totalTime={30} />
          <div>
            <p className="text-xs text-gray-400">Question {currentIndex + 1} of {scenarios.length}</p>
            <p className="text-sm font-bold text-white">Score: {score}/{currentIndex + (selectedAnswer !== null ? 1 : 0)}</p>
          </div>
        </div>
        {/* Progress dots */}
        <div className="flex gap-1">
          {scenarios.map((_, i) => (
            <div
              key={i}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                i < results.length
                  ? results[i]?.isCorrect
                    ? "bg-emerald-400"
                    : "bg-red-400"
                  : i === currentIndex
                  ? "bg-amber-400"
                  : "bg-gray-600"
              }`}
            />
          ))}
        </div>
      </div>

      <ScenarioHeader scenario={currentScenario} />

      <h3 className="text-lg font-bold text-white mb-4 text-center">
        {currentScenario.title}
      </h3>

      <div className="mb-8">
        <PokerTable scenario={currentScenario} />
      </div>

      <ActionPanel
        options={currentScenario.options}
        onSelect={handleAnswer}
        disabled={selectedAnswer !== null}
        selectedIndex={selectedAnswer}
        result={selectedAnswer !== null ? results[results.length - 1] : null}
      />
    </div>
  );
}
