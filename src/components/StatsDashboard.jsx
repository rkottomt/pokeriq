import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  BarChart, Bar, Cell, PieChart, Pie,
} from "recharts";
import { useProgress } from "../context/ProgressContext";
import { useStreak } from "../hooks/useStreak";
import {
  calculateOverallAccuracy, calculateStreetAccuracy,
  calculateConceptAccuracy, calculateDifficultyAccuracy,
  calculateGradeDistribution, getWeakestConcepts,
  getStrongestConcepts, calculateAccuracyOverTime,
  calculateAvgQuizScore,
} from "../utils/statsCalculator";
import { formatPercent, formatDate, getGradeInfo } from "../utils/formatters";
import { getScenarioById } from "../utils/scenarioEngine";
import {
  BarChart3, Target, Flame, Award, TrendingDown,
  TrendingUp, Bookmark, ChevronDown, ChevronUp, Dumbbell,
} from "lucide-react";
import PlayingCard from "./PlayingCard";

const GRADE_COLORS = {
  Best: "#10b981", Good: "#22c55e", Okay: "#eab308",
  Mistake: "#ef4444", Blunder: "#dc2626",
};

const DIFFICULTY_COLORS = {
  Beginner: "#10b981", Intermediate: "#3b82f6",
  Advanced: "#a855f7", Expert: "#ef4444",
};

function StatCard({ icon: Icon, label, value, subtext, color = "text-amber-400" }) {
  return (
    <div className="p-4 rounded-xl bg-[#0f2318] border border-[#1a3a20]">
      <div className="flex items-center gap-2 mb-1">
        <Icon size={14} className="text-gray-400" />
        <span className="text-xs text-gray-400">{label}</span>
      </div>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      {subtext && <p className="text-xs text-gray-500 mt-0.5">{subtext}</p>}
    </div>
  );
}

export default function StatsDashboard({ onDrillConcept }) {
  const { progress } = useProgress();
  const { streakInfo, unlockedAchievements } = useStreak();
  const [expandedSession, setExpandedSession] = useState(null);

  const stats = useMemo(() => {
    const answers = progress.answers;
    return {
      accuracy: calculateOverallAccuracy(answers),
      streetAccuracy: calculateStreetAccuracy(answers),
      conceptAccuracy: calculateConceptAccuracy(answers),
      difficultyAccuracy: calculateDifficultyAccuracy(answers),
      gradeDistribution: calculateGradeDistribution(answers),
      weakest: getWeakestConcepts(answers),
      strongest: getStrongestConcepts(answers),
      accuracyOverTime: calculateAccuracyOverTime(progress.sessions),
      avgQuizScore: calculateAvgQuizScore(progress.quizSessions),
    };
  }, [progress]);

  const radarData = stats.streetAccuracy.map((s) => ({
    street: s.street,
    accuracy: Math.round(s.accuracy * 100),
    fullMark: 100,
  }));

  const hasData = progress.totalHands > 0;

  if (!hasData) {
    return (
      <div className="w-full max-w-3xl mx-auto px-4 pb-8 text-center">
        <BarChart3 size={48} className="mx-auto text-gray-600 mb-4" />
        <h2 className="text-xl font-bold text-white mb-2">No Stats Yet</h2>
        <p className="text-gray-400 text-sm">Complete some training hands or quizzes to see your stats here.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-8 space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <BarChart3 size={24} className="text-amber-400" />
        <h2 className="text-xl font-bold text-white">Stats Dashboard</h2>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <StatCard icon={Target} label="Total Hands" value={progress.totalHands} />
        <StatCard icon={Target} label="Accuracy" value={formatPercent(stats.accuracy)} color={stats.accuracy >= 0.7 ? "text-emerald-400" : "text-amber-400"} />
        <StatCard icon={Flame} label="Current Streak" value={streakInfo.currentStreak} color="text-orange-400" />
        <StatCard icon={Award} label="Avg Quiz" value={stats.avgQuizScore.toFixed(1)} subtext="out of 10" />
        <StatCard
          icon={TrendingDown}
          label="Weakest"
          value={stats.weakest[0]?.concept || "—"}
          color="text-red-400"
        />
        <StatCard
          icon={TrendingUp}
          label="Strongest"
          value={stats.strongest[0]?.concept || "—"}
          color="text-emerald-400"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Accuracy over time */}
        {stats.accuracyOverTime.length > 1 && (
          <div className="p-4 rounded-xl bg-[#0f2318] border border-[#1a3a20]">
            <h3 className="text-sm font-semibold text-gray-300 mb-3">Accuracy Over Time</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={stats.accuracyOverTime}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a3a20" />
                <XAxis dataKey="session" tick={{ fill: "#6b7280", fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fill: "#6b7280", fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "#0f2318", border: "1px solid #1a3a20", borderRadius: "8px" }} />
                <Line type="monotone" dataKey="accuracy" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3, fill: "#f59e0b" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Street radar */}
        <div className="p-4 rounded-xl bg-[#0f2318] border border-[#1a3a20]">
          <h3 className="text-sm font-semibold text-gray-300 mb-3">Performance by Street</h3>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#1a3a20" />
              <PolarAngleAxis dataKey="street" tick={{ fill: "#9ca3af", fontSize: 11 }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              <Radar dataKey="accuracy" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.2} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Concept accuracy */}
        {stats.conceptAccuracy.length > 0 && (
          <div className="p-4 rounded-xl bg-[#0f2318] border border-[#1a3a20]">
            <h3 className="text-sm font-semibold text-gray-300 mb-3">Performance by Concept</h3>
            <ResponsiveContainer width="100%" height={Math.max(200, stats.conceptAccuracy.length * 28)}>
              <BarChart data={stats.conceptAccuracy} layout="vertical" margin={{ left: 80 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a3a20" />
                <XAxis type="number" domain={[0, 1]} tickFormatter={(v) => `${(v * 100).toFixed(0)}%`} tick={{ fill: "#6b7280", fontSize: 10 }} />
                <YAxis type="category" dataKey="concept" tick={{ fill: "#9ca3af", fontSize: 10 }} width={80} />
                <Tooltip formatter={(v) => `${(v * 100).toFixed(1)}%`} contentStyle={{ background: "#0f2318", border: "1px solid #1a3a20", borderRadius: "8px" }} />
                <Bar dataKey="accuracy" radius={[0, 4, 4, 0]}>
                  {stats.conceptAccuracy.map((entry, i) => (
                    <Cell key={i} fill={entry.accuracy >= 0.7 ? "#10b981" : entry.accuracy >= 0.4 ? "#f59e0b" : "#ef4444"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Grade distribution */}
        <div className="p-4 rounded-xl bg-[#0f2318] border border-[#1a3a20]">
          <h3 className="text-sm font-semibold text-gray-300 mb-3">Grade Distribution</h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={stats.gradeDistribution.filter((g) => g.count > 0)}
                  cx="50%" cy="50%"
                  innerRadius={50} outerRadius={80}
                  paddingAngle={3}
                  dataKey="count"
                >
                  {stats.gradeDistribution.filter((g) => g.count > 0).map((entry, i) => (
                    <Cell key={i} fill={GRADE_COLORS[entry.grade]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name, entry) => [`${value} (${(entry.payload.percent * 100).toFixed(0)}%)`, entry.payload.grade]}
                  contentStyle={{ background: "#0f2318", border: "1px solid #1a3a20", borderRadius: "8px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-2">
            {stats.gradeDistribution.filter((g) => g.count > 0).map((g) => (
              <div key={g.grade} className="flex items-center gap-1.5 text-xs">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: GRADE_COLORS[g.grade] }} />
                <span className="text-gray-400">{g.grade}: {g.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weak spots */}
      {stats.weakest.length > 0 && (
        <div className="p-4 rounded-xl bg-[#0f2318] border border-[#1a3a20]">
          <h3 className="text-sm font-semibold text-gray-300 mb-3">Weak Spots</h3>
          <div className="space-y-2">
            {stats.weakest.map((w) => (
              <div key={w.concept} className="flex items-center justify-between gap-3 p-2 rounded-lg bg-[#0a1a0f]">
                <div className="flex-1">
                  <p className="text-sm text-white">{w.concept}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${w.accuracy * 100}%`,
                          background: w.accuracy >= 0.7 ? "#10b981" : w.accuracy >= 0.4 ? "#f59e0b" : "#ef4444",
                        }}
                      />
                    </div>
                    <span className="text-xs text-gray-400">{formatPercent(w.accuracy)}</span>
                  </div>
                </div>
                {onDrillConcept && (
                  <button
                    onClick={() => onDrillConcept(w.concept)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-semibold hover:border-amber-500/50 transition-colors"
                  >
                    <Dumbbell size={12} /> Drill
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Achievements */}
      {unlockedAchievements.length > 0 && (
        <div className="p-4 rounded-xl bg-[#0f2318] border border-[#1a3a20]">
          <h3 className="text-sm font-semibold text-gray-300 mb-3">Achievements</h3>
          <div className="flex flex-wrap gap-3">
            {unlockedAchievements.map((a) => (
              <div key={a.id} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <span className="text-lg">{a.emoji}</span>
                <div>
                  <p className="text-xs font-semibold text-amber-400">{a.title}</p>
                  <p className="text-[10px] text-gray-400">{a.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bookmarked hands */}
      {progress.bookmarks.length > 0 && (
        <div className="p-4 rounded-xl bg-[#0f2318] border border-[#1a3a20]">
          <div className="flex items-center gap-2 mb-3">
            <Bookmark size={14} className="text-amber-400" />
            <h3 className="text-sm font-semibold text-gray-300">Bookmarked Hands</h3>
          </div>
          <div className="space-y-2">
            {progress.bookmarks.map((id) => {
              const scenario = getScenarioById(id);
              if (!scenario) return null;
              return (
                <div key={id} className="flex items-center gap-3 p-2 rounded-lg bg-[#0a1a0f]">
                  <div className="flex gap-1">
                    {scenario.heroCards.map((c) => (
                      <PlayingCard key={c} card={c} size="sm" delay={0} />
                    ))}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white truncate">{scenario.title}</p>
                    <p className="text-xs text-gray-400">{scenario.street} • {scenario.concept}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Session history */}
      {progress.sessions.length > 0 && (
        <div className="p-4 rounded-xl bg-[#0f2318] border border-[#1a3a20]">
          <h3 className="text-sm font-semibold text-gray-300 mb-3">Session History</h3>
          <div className="space-y-1">
            <div className="grid grid-cols-5 gap-2 px-2 text-[10px] text-gray-500 uppercase tracking-wider">
              <span>Date</span>
              <span>Mode</span>
              <span>Hands</span>
              <span>Accuracy</span>
              <span>Time</span>
            </div>
            {[...progress.sessions].reverse().slice(0, 20).map((session, i) => (
              <div key={i} className="grid grid-cols-5 gap-2 px-2 py-1.5 rounded-lg hover:bg-[#0a1a0f] text-xs text-gray-300">
                <span>{formatDate(session.date)}</span>
                <span>{session.mode}</span>
                <span>{session.hands}</span>
                <span>{formatPercent(session.accuracy)}</span>
                <span>{session.timeSpent ? `${Math.round(session.timeSpent / 60)}m` : "—"}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
