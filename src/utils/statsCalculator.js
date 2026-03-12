export function calculateOverallAccuracy(answers) {
  if (!answers || answers.length === 0) return 0;
  const correct = answers.filter(
    (a) => a.grade === "Best" || a.grade === "Good"
  ).length;
  return correct / answers.length;
}

export function calculateStreetAccuracy(answers) {
  const streets = ["Preflop", "Flop", "Turn", "River"];
  return streets.map((street) => {
    const streetAnswers = answers.filter((a) => a.street === street);
    if (streetAnswers.length === 0) return { street, accuracy: 0, total: 0 };
    const correct = streetAnswers.filter(
      (a) => a.grade === "Best" || a.grade === "Good"
    ).length;
    return {
      street,
      accuracy: correct / streetAnswers.length,
      total: streetAnswers.length,
    };
  });
}

export function calculateConceptAccuracy(answers) {
  const conceptMap = {};
  answers.forEach((a) => {
    if (!conceptMap[a.concept]) {
      conceptMap[a.concept] = { total: 0, correct: 0 };
    }
    conceptMap[a.concept].total++;
    if (a.grade === "Best" || a.grade === "Good") {
      conceptMap[a.concept].correct++;
    }
  });

  return Object.entries(conceptMap)
    .map(([concept, data]) => ({
      concept,
      accuracy: data.correct / data.total,
      total: data.total,
      correct: data.correct,
    }))
    .sort((a, b) => a.accuracy - b.accuracy);
}

export function calculateDifficultyAccuracy(answers) {
  const difficulties = ["Beginner", "Intermediate", "Advanced", "Expert"];
  return difficulties.map((difficulty) => {
    const diffAnswers = answers.filter((a) => a.difficulty === difficulty);
    if (diffAnswers.length === 0)
      return { difficulty, accuracy: 0, total: 0 };
    const correct = diffAnswers.filter(
      (a) => a.grade === "Best" || a.grade === "Good"
    ).length;
    return {
      difficulty,
      accuracy: correct / diffAnswers.length,
      total: diffAnswers.length,
    };
  });
}

export function calculateGradeDistribution(answers) {
  const grades = { Best: 0, Good: 0, Okay: 0, Mistake: 0, Blunder: 0 };
  answers.forEach((a) => {
    if (grades[a.grade] !== undefined) grades[a.grade]++;
  });
  const total = answers.length || 1;
  return Object.entries(grades).map(([grade, count]) => ({
    grade,
    count,
    percent: count / total,
  }));
}

export function getWeakestConcepts(answers, count = 5) {
  const conceptAcc = calculateConceptAccuracy(answers);
  return conceptAcc.filter((c) => c.total >= 2).slice(0, count);
}

export function getStrongestConcepts(answers, count = 5) {
  const conceptAcc = calculateConceptAccuracy(answers);
  return conceptAcc
    .filter((c) => c.total >= 2)
    .sort((a, b) => b.accuracy - a.accuracy)
    .slice(0, count);
}

export function calculateAccuracyOverTime(sessions, count = 30) {
  const recent = sessions.slice(-count);
  return recent.map((session, index) => ({
    session: index + 1,
    accuracy: session.accuracy * 100,
    date: session.date,
  }));
}

export function calculateCurrentStreak(answers) {
  let streak = 0;
  for (let i = answers.length - 1; i >= 0; i--) {
    if (answers[i].grade === "Best" || answers[i].grade === "Good") {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export function calculateAvgQuizScore(quizSessions) {
  if (!quizSessions || quizSessions.length === 0) return 0;
  const total = quizSessions.reduce((sum, s) => sum + s.score, 0);
  return total / quizSessions.length;
}
