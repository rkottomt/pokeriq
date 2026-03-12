import { useMemo } from "react";
import { useProgress } from "../context/ProgressContext";
import { achievements } from "../data/achievements";

export function useStreak() {
  const { progress } = useProgress();

  const streakInfo = useMemo(() => ({
    currentStreak: progress.currentStreak,
    bestStreak: progress.bestStreak,
    loginStreak: progress.loginStreak,
  }), [progress.currentStreak, progress.bestStreak, progress.loginStreak]);

  const unlockedAchievements = useMemo(() => {
    return achievements.filter((a) =>
      progress.unlockedAchievements.includes(a.id)
    );
  }, [progress.unlockedAchievements]);

  const lockedAchievements = useMemo(() => {
    return achievements.filter(
      (a) => !progress.unlockedAchievements.includes(a.id)
    );
  }, [progress.unlockedAchievements]);

  const nextAchievementHint = useMemo(() => {
    if (lockedAchievements.length === 0) return null;
    return lockedAchievements[0];
  }, [lockedAchievements]);

  return {
    streakInfo,
    unlockedAchievements,
    lockedAchievements,
    nextAchievementHint,
  };
}
