import { getDifficultyColor, getStreetColor } from "../utils/formatters";

export default function ScenarioHeader({ scenario }) {
  if (!scenario) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStreetColor(scenario.street)}`}>
        {scenario.street}
      </span>
      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getDifficultyColor(scenario.difficulty)}`}>
        {scenario.difficulty}
      </span>
      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold border border-amber-500/40 bg-amber-500/20 text-amber-400">
        {scenario.concept}
      </span>
      <span className="text-xs text-gray-400 ml-auto">
        {scenario.gameContext}
      </span>
    </div>
  );
}
