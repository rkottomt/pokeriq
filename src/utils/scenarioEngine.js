import scenarios from "../data/scenarios";

export function filterScenarios({ street, difficulty, concept, excludeIds = [] }) {
  return scenarios.filter((s) => {
    if (street && street !== "All" && s.street !== street) return false;
    if (difficulty && difficulty !== "All" && s.difficulty !== difficulty) return false;
    if (concept && concept !== "All" && s.concept !== concept) return false;
    if (excludeIds.includes(s.id)) return false;
    return true;
  });
}

export function getNextScenario({ filters = {}, recentIds = [], history = [] }) {
  const available = filterScenarios({
    ...filters,
    excludeIds: recentIds.slice(0, 10),
  });

  if (available.length === 0) {
    const fallback = filterScenarios({ ...filters, excludeIds: [] });
    if (fallback.length === 0) return scenarios[0];
    return fallback[Math.floor(Math.random() * fallback.length)];
  }

  const answeredIds = new Set(history.map((h) => h.scenarioId));
  const unseen = available.filter((s) => !answeredIds.has(s.id));

  const pool = unseen.length > 0 ? unseen : available;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function getQuizScenarios({ count = 10, filters = {} }) {
  const available = filterScenarios(filters);
  const shuffled = [...available].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function gradeAnswer(scenario, selectedOptionIndex) {
  const option = scenario.options[selectedOptionIndex];
  return {
    scenarioId: scenario.id,
    street: scenario.street,
    concept: scenario.concept,
    difficulty: scenario.difficulty,
    selectedOption: option,
    isCorrect: option.isCorrect,
    grade: option.grade,
    timestamp: new Date().toISOString(),
  };
}

export function getAllConcepts() {
  const concepts = new Set();
  scenarios.forEach((s) => concepts.add(s.concept));
  return Array.from(concepts).sort();
}

export function getAllStreets() {
  return ["Preflop", "Flop", "Turn", "River"];
}

export function getAllDifficulties() {
  return ["Beginner", "Intermediate", "Advanced", "Expert"];
}

export function getScenarioById(id) {
  return scenarios.find((s) => s.id === id) || null;
}

export function getScenariosByConceptTag(concept) {
  return scenarios.filter(
    (s) => s.concept === concept || s.relatedConcepts.includes(concept)
  );
}
