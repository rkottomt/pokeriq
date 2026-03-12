export function formatBB(amount) {
  if (amount === undefined || amount === null) return "0BB";
  return `${amount}BB`;
}

export function formatPercent(value, decimals = 1) {
  if (value === undefined || value === null || isNaN(value)) return "0%";
  return `${(value * 100).toFixed(decimals)}%`;
}

export function formatPercentRaw(value, decimals = 0) {
  if (value === undefined || value === null || isNaN(value)) return "0%";
  return `${value.toFixed(decimals)}%`;
}

export function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function getGradeInfo(grade) {
  const grades = {
    Best: { emoji: "✅", label: "Best Play", color: "text-emerald-400", bg: "bg-emerald-500/20", border: "border-emerald-500/40" },
    Good: { emoji: "🟢", label: "Good", color: "text-green-400", bg: "bg-green-500/20", border: "border-green-500/40" },
    Okay: { emoji: "🟡", label: "Okay", color: "text-yellow-400", bg: "bg-yellow-500/20", border: "border-yellow-500/40" },
    Mistake: { emoji: "🔴", label: "Mistake", color: "text-red-400", bg: "bg-red-500/20", border: "border-red-500/40" },
    Blunder: { emoji: "💀", label: "Blunder", color: "text-red-500", bg: "bg-red-600/20", border: "border-red-600/40" },
  };
  return grades[grade] || grades.Okay;
}

export function getDifficultyColor(difficulty) {
  const colors = {
    Beginner: "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
    Intermediate: "bg-blue-500/20 text-blue-400 border-blue-500/40",
    Advanced: "bg-purple-500/20 text-purple-400 border-purple-500/40",
    Expert: "bg-red-500/20 text-red-400 border-red-500/40",
  };
  return colors[difficulty] || colors.Beginner;
}

export function getStreetColor(street) {
  const colors = {
    Preflop: "bg-amber-500/20 text-amber-400 border-amber-500/40",
    Flop: "bg-cyan-500/20 text-cyan-400 border-cyan-500/40",
    Turn: "bg-indigo-500/20 text-indigo-400 border-indigo-500/40",
    River: "bg-rose-500/20 text-rose-400 border-rose-500/40",
  };
  return colors[street] || colors.Preflop;
}

export function getQuizGrade(score) {
  if (score >= 9) return { emoji: "🏆", label: "Shark", color: "text-amber-400" };
  if (score >= 7) return { emoji: "🎯", label: "Solid Reg", color: "text-emerald-400" };
  if (score >= 5) return { emoji: "📈", label: "Improving", color: "text-blue-400" };
  return { emoji: "🐟", label: "Fish", color: "text-red-400" };
}
