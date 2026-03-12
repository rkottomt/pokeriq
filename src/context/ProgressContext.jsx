import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { achievements } from "../data/achievements";

const ProgressContext = createContext(null);

const DEFAULT_PROGRESS = {
  answers: [],
  totalHands: 0,
  currentStreak: 0,
  bestStreak: 0,
  loginStreak: 0,
  lastLoginDate: null,
  quizSessions: [],
  sessions: [],
  bookmarks: [],
  unlockedAchievements: [],
  onboarding: null,
  recentScenarioIds: [],
};

function loadProgress() {
  try {
    const stored = localStorage.getItem("riveriq-progress");
    if (stored) {
      return { ...DEFAULT_PROGRESS, ...JSON.parse(stored) };
    }
  } catch (e) {
    console.warn("Failed to load progress:", e);
  }
  return { ...DEFAULT_PROGRESS };
}

function saveProgress(progress) {
  try {
    localStorage.setItem("riveriq-progress", JSON.stringify(progress));
  } catch (e) {
    console.warn("Failed to save progress:", e);
  }
}

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(loadProgress);
  const [newAchievement, setNewAchievement] = useState(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    const today = new Date().toDateString();
    if (progress.lastLoginDate !== today) {
      setProgress((prev) => {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const wasYesterday = prev.lastLoginDate === yesterday.toDateString();
        return {
          ...prev,
          lastLoginDate: today,
          loginStreak: wasYesterday ? prev.loginStreak + 1 : 1,
        };
      });
    }
  }, []);

  const checkAchievements = useCallback(
    (updatedProgress) => {
      for (const achievement of achievements) {
        if (
          !updatedProgress.unlockedAchievements.includes(achievement.id) &&
          achievement.condition(updatedProgress)
        ) {
          setNewAchievement(achievement);
          return {
            ...updatedProgress,
            unlockedAchievements: [
              ...updatedProgress.unlockedAchievements,
              achievement.id,
            ],
          };
        }
      }
      return updatedProgress;
    },
    []
  );

  const recordAnswer = useCallback(
    (answer) => {
      setProgress((prev) => {
        const isCorrect = answer.grade === "Best" || answer.grade === "Good";
        const newStreak = isCorrect ? prev.currentStreak + 1 : 0;
        const updated = {
          ...prev,
          answers: [...prev.answers, answer],
          totalHands: prev.totalHands + 1,
          currentStreak: newStreak,
          bestStreak: Math.max(prev.bestStreak, newStreak),
          recentScenarioIds: [
            answer.scenarioId,
            ...prev.recentScenarioIds,
          ].slice(0, 10),
        };
        return checkAchievements(updated);
      });
    },
    [checkAchievements]
  );

  const recordQuizSession = useCallback(
    (session) => {
      setProgress((prev) => {
        const updated = {
          ...prev,
          quizSessions: [...prev.quizSessions, session],
          sessions: [
            ...prev.sessions,
            {
              date: new Date().toISOString(),
              mode: "Quiz",
              hands: session.totalQuestions,
              accuracy: session.score / session.totalQuestions,
              timeSpent: session.timeSpent || 0,
            },
          ],
        };
        return checkAchievements(updated);
      });
    },
    [checkAchievements]
  );

  const recordTrainingSession = useCallback(
    (handsPlayed, accuracy, timeSpent) => {
      setProgress((prev) => ({
        ...prev,
        sessions: [
          ...prev.sessions,
          {
            date: new Date().toISOString(),
            mode: "Training",
            hands: handsPlayed,
            accuracy,
            timeSpent: timeSpent || 0,
          },
        ],
      }));
    },
    []
  );

  const toggleBookmark = useCallback((scenarioId) => {
    setProgress((prev) => {
      const isBookmarked = prev.bookmarks.includes(scenarioId);
      const updated = {
        ...prev,
        bookmarks: isBookmarked
          ? prev.bookmarks.filter((id) => id !== scenarioId)
          : [...prev.bookmarks, scenarioId],
      };
      return checkAchievements(updated);
    });
  }, [checkAchievements]);

  const setOnboarding = useCallback((data) => {
    setProgress((prev) => ({ ...prev, onboarding: data }));
  }, []);

  const dismissAchievement = useCallback(() => {
    setNewAchievement(null);
  }, []);

  const value = {
    progress,
    recordAnswer,
    recordQuizSession,
    recordTrainingSession,
    toggleBookmark,
    setOnboarding,
    newAchievement,
    dismissAchievement,
  };

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }
  return context;
}
