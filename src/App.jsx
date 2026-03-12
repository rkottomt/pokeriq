import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useProgress } from "./context/ProgressContext";
import TrainingMode from "./components/TrainingMode";
import QuizMode from "./components/QuizMode";
import ConceptLibrary from "./components/ConceptLibrary";
import StatsDashboard from "./components/StatsDashboard";
import OnboardingFlow from "./components/OnboardingFlow";
import AchievementModal from "./components/AchievementModal";
import StreakTracker from "./components/StreakTracker";
import { Dumbbell, Clock, BookOpen, BarChart3 } from "lucide-react";

const TABS = [
  { id: "training", label: "Training", icon: Dumbbell },
  { id: "quiz", label: "Quiz", icon: Clock },
  { id: "concepts", label: "Concepts", icon: BookOpen },
  { id: "stats", label: "Stats", icon: BarChart3 },
];

export default function App() {
  const { progress } = useProgress();
  const [activeTab, setActiveTab] = useState("training");
  const [trainingConcept, setTrainingConcept] = useState(null);

  const showOnboarding = !progress.onboarding;

  const handlePracticeConcept = useCallback((concept) => {
    setTrainingConcept(concept);
    setActiveTab("training");
  }, []);

  const handleDrillConcept = useCallback((concept) => {
    setTrainingConcept(concept);
    setActiveTab("training");
  }, []);

  return (
    <div className="min-h-screen bg-[#0a1a0f] text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#0a1a0f]/90 backdrop-blur-md border-b border-[#1a3a20]">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <span className="text-white font-black text-sm">♠</span>
            </div>
            <span className="text-lg font-black text-white hidden sm:inline">
              River<span className="text-amber-400">IQ</span>
            </span>
          </div>

          <StreakTracker />
        </div>

        {/* Tab navigation */}
        <div className="max-w-5xl mx-auto px-4">
          <nav className="flex gap-1">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (tab.id !== "training") setTrainingConcept(null);
                  }}
                  className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-t-lg transition-all relative ${
                    isActive
                      ? "text-amber-400"
                      : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  <Icon size={15} />
                  <span className="hidden sm:inline">{tab.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="tab-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400 rounded-t"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-5xl mx-auto py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "training" && <TrainingMode initialConcept={trainingConcept} />}
            {activeTab === "quiz" && <QuizMode />}
            {activeTab === "concepts" && <ConceptLibrary onPracticeConcept={handlePracticeConcept} />}
            {activeTab === "stats" && <StatsDashboard onDrillConcept={handleDrillConcept} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Onboarding overlay */}
      {showOnboarding && <OnboardingFlow />}

      {/* Achievement celebration */}
      <AchievementModal />
    </div>
  );
}
