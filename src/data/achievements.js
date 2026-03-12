export const achievements = [
  {
    id: "sharp",
    title: "Sharp",
    emoji: "🎯",
    description: "Get 10 correct answers in a row",
    condition: (progress) => progress.currentStreak >= 10,
  },
  {
    id: "student",
    title: "Student",
    emoji: "📚",
    description: "Complete 50 training hands",
    condition: (progress) => progress.totalHands >= 50,
  },
  {
    id: "crusher",
    title: "Crusher",
    emoji: "🏆",
    description: "Score 10/10 on a quiz",
    condition: (progress) => progress.quizSessions.some(s => s.score === 10),
  },
  {
    id: "hand-reader",
    title: "Hand Reader",
    emoji: "🔍",
    description: "90%+ accuracy on River scenarios",
    condition: (progress) => {
      const riverAnswers = progress.answers.filter(a => a.street === "River");
      if (riverAnswers.length < 5) return false;
      const correct = riverAnswers.filter(a => a.grade === "Best" || a.grade === "Good").length;
      return (correct / riverAnswers.length) >= 0.9;
    },
  },
  {
    id: "grinder",
    title: "Grinder",
    emoji: "💪",
    description: "7-day login streak",
    condition: (progress) => progress.loginStreak >= 7,
  },
  {
    id: "gto-ghost",
    title: "GTO Ghost",
    emoji: "🧠",
    description: "90%+ overall accuracy across 100+ hands",
    condition: (progress) => {
      if (progress.totalHands < 100) return false;
      const correct = progress.answers.filter(a => a.grade === "Best" || a.grade === "Good").length;
      return (correct / progress.totalHands) >= 0.9;
    },
  },
  {
    id: "first-blood",
    title: "First Blood",
    emoji: "🃏",
    description: "Complete your first training hand",
    condition: (progress) => progress.totalHands >= 1,
  },
  {
    id: "quiz-taker",
    title: "Quiz Taker",
    emoji: "📝",
    description: "Complete your first quiz",
    condition: (progress) => progress.quizSessions.length >= 1,
  },
  {
    id: "bookworm",
    title: "Bookworm",
    emoji: "📖",
    description: "Bookmark 10 hands for review",
    condition: (progress) => progress.bookmarks.length >= 10,
  },
  {
    id: "well-rounded",
    title: "Well Rounded",
    emoji: "🎓",
    description: "Answer correctly on all 4 streets",
    condition: (progress) => {
      const streets = ["Preflop", "Flop", "Turn", "River"];
      return streets.every(street =>
        progress.answers.some(a => a.street === street && (a.grade === "Best" || a.grade === "Good"))
      );
    },
  },
  {
    id: "century",
    title: "Century",
    emoji: "💯",
    description: "Complete 100 training hands",
    condition: (progress) => progress.totalHands >= 100,
  },
  {
    id: "streak-five",
    title: "Hot Streak",
    emoji: "🔥",
    description: "Get 5 correct answers in a row",
    condition: (progress) => progress.currentStreak >= 5,
  }
];

export default achievements;
