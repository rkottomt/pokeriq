import { useStreak } from "../hooks/useStreak";
import { Flame, Calendar, Trophy } from "lucide-react";

export default function StreakTracker() {
  const { streakInfo } = useStreak();

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-1.5" title="Current correct streak">
        <Flame size={14} className={streakInfo.currentStreak >= 3 ? "text-orange-400" : "text-gray-500"} />
        <span className="text-xs font-bold text-gray-300">{streakInfo.currentStreak}</span>
      </div>
      <div className="flex items-center gap-1.5" title="Login streak">
        <Calendar size={14} className={streakInfo.loginStreak >= 3 ? "text-emerald-400" : "text-gray-500"} />
        <span className="text-xs font-bold text-gray-300">{streakInfo.loginStreak}d</span>
      </div>
      <div className="flex items-center gap-1.5" title="Best streak">
        <Trophy size={14} className="text-amber-400" />
        <span className="text-xs font-bold text-gray-300">{streakInfo.bestStreak}</span>
      </div>
    </div>
  );
}
