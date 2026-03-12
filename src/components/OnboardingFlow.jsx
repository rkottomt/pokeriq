import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useProgress } from "../context/ProgressContext";
import { Spade } from "lucide-react";

const STEPS = [
  {
    title: "What's your experience level?",
    subtitle: "We'll adjust difficulty to match your skill",
    type: "single",
    options: ["Beginner", "Intermediate", "Advanced", "Expert"],
    key: "level",
  },
  {
    title: "What do you want to work on most?",
    subtitle: "Select all that apply",
    type: "multi",
    options: ["Preflop", "Flop Decisions", "Bluffing", "Bet Sizing", "Hand Reading", "All Areas"],
    key: "focus",
  },
  {
    title: "Choose your training mode",
    subtitle: "You can change this anytime",
    type: "single",
    options: ["Casual (no timer)", "Competitive (timed quiz)"],
    key: "mode",
  },
];

export default function OnboardingFlow() {
  const { setOnboarding } = useProgress();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    level: null,
    focus: [],
    mode: null,
  });

  const currentStep = STEPS[step];

  const handleSelect = (option) => {
    if (currentStep.type === "single") {
      setAnswers((prev) => ({ ...prev, [currentStep.key]: option }));
    } else {
      setAnswers((prev) => {
        const current = prev[currentStep.key];
        if (option === "All Areas") return { ...prev, [currentStep.key]: ["All Areas"] };
        const filtered = current.filter((o) => o !== "All Areas");
        return {
          ...prev,
          [currentStep.key]: filtered.includes(option)
            ? filtered.filter((o) => o !== option)
            : [...filtered, option],
        };
      });
    }
  };

  const canProceed =
    currentStep.type === "single"
      ? answers[currentStep.key] !== null
      : answers[currentStep.key].length > 0;

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      setOnboarding(answers);
    }
  };

  const handleSkip = () => {
    setOnboarding({ level: "Intermediate", focus: ["All Areas"], mode: "Casual (no timer)" });
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-[#0f2318] border border-[#1a3a20] rounded-2xl shadow-2xl max-w-md w-full p-6"
      >
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
              <span className="text-white font-black text-lg">♠</span>
            </div>
            <span className="text-2xl font-black text-white">
              River<span className="text-amber-400">IQ</span>
            </span>
          </div>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-colors ${
                i <= step ? "bg-amber-400" : "bg-gray-600"
              }`}
            />
          ))}
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            className="text-center mb-6"
          >
            <h3 className="text-lg font-bold text-white mb-1">
              {currentStep.title}
            </h3>
            <p className="text-sm text-gray-400">{currentStep.subtitle}</p>
          </motion.div>
        </AnimatePresence>

        {/* Options */}
        <div className="grid grid-cols-2 gap-2 mb-6">
          {currentStep.options.map((option) => {
            const isSelected =
              currentStep.type === "single"
                ? answers[currentStep.key] === option
                : answers[currentStep.key].includes(option);

            return (
              <motion.button
                key={option}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelect(option)}
                className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all ${
                  isSelected
                    ? "bg-amber-500/20 border-amber-500/50 text-amber-400"
                    : "bg-[#0a1a0f] border-[#1a3a20] text-gray-300 hover:border-gray-500"
                }`}
              >
                {option}
              </motion.button>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <button
            onClick={handleSkip}
            className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
          >
            Skip setup
          </button>
          <motion.button
            whileHover={canProceed ? { scale: 1.03 } : {}}
            whileTap={canProceed ? { scale: 0.97 } : {}}
            onClick={handleNext}
            disabled={!canProceed}
            className={`py-2.5 px-6 rounded-xl font-bold text-sm transition-all ${
              canProceed
                ? "bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg shadow-amber-500/20"
                : "bg-gray-700 text-gray-500 cursor-not-allowed"
            }`}
          >
            {step < STEPS.length - 1 ? "Next" : "Start Training"}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
