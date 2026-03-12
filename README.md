# RiverIQ — Texas Hold'em Training App

An interactive Texas Hold'em cash game training app with scenario quizzes, GTO concepts, and skill tracking. Fully client-side with no backend or API keys required.

## Features

- **Training Mode**: Practice poker scenarios at different decision points (preflop, flop, turn, river) with detailed GTO explanations
- **Quiz Mode**: Timed 10-question rapid-fire quizzes with 30-second countdown per question
- **Concept Library**: Reference guide covering 16 poker concepts from preflop fundamentals to exploitative adjustments
- **Stats Dashboard**: Full skill tracking with accuracy charts, street performance radar, concept analysis, and session history
- **60+ Scenarios**: Realistic poker hands covering preflop (15), flop (20), turn (15), and river (10) decisions
- **Achievement System**: Unlockable badges for milestones with confetti celebration animations
- **Streak Tracking**: Daily login streaks and correct answer streaks
- **Bookmarking**: Save hands for later review
- **Onboarding**: First-visit setup to customize difficulty and focus areas

## Tech Stack

- React 19 + Vite 7
- Tailwind CSS 4
- Recharts (charts and data visualization)
- Framer Motion (animations)
- Radix UI primitives (accessible UI components)
- Lucide React (icons)
- localStorage for all data persistence

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Adding New Scenarios

Scenarios are defined in `src/data/scenarios.js`. Each scenario follows this structure:

```js
{
  id: "unique-id",
  title: "Descriptive Title",
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert",
  concept: "Concept Tag",
  street: "Preflop" | "Flop" | "Turn" | "River",
  position: "BTN",          // Hero's position
  heroCards: ["Ah", "Kd"],  // Card format: Rank + suit (h/d/c/s)
  board: ["Qs", "7c", "2h"], // Empty for preflop
  potSize: 12,              // In BB
  effectiveStack: 94,       // In BB
  villainAction: "Villain checks",
  villainPosition: "BB",
  gameContext: "$2/$5 live, 100BB effective, 6-max",
  options: [
    { label: "Bet 4BB", action: "bet", isCorrect: true, grade: "Best" },
    { label: "Check", action: "check", isCorrect: false, grade: "Mistake" },
    { label: "Bet 9BB", action: "bet", isCorrect: false, grade: "Okay" }
  ],
  explanation: "Full explanation of the correct play...",
  keyConceptExplained: "2-3 sentence concept summary...",
  relatedConcepts: ["Concept1", "Concept2"]
}
```

Each scenario must have exactly one "Best" answer, and at least one "Mistake" or "Blunder" answer for meaningful grading contrast.

**Card notation**: Rank (A, K, Q, J, T, 9-2) + suit (h=hearts, d=diamonds, c=clubs, s=spades). Example: `Ah` = Ace of hearts, `Td` = Ten of diamonds.

## Deploy to Vercel

1. Push code to a Git repository
2. Import the repository on [vercel.com](https://vercel.com)
3. Vercel auto-detects Vite — no configuration needed
4. The included `vercel.json` handles SPA routing

Or deploy via CLI:

```bash
npm i -g vercel
vercel
```

## Project Structure

```
src/
  components/       # React components
  data/             # Scenarios, concepts, achievements
  hooks/            # Custom hooks (useProgress, useStreak, useScenarios)
  utils/            # Pure utility functions
  context/          # React context (ProgressContext)
  lib/              # Shared utilities (cn helper)
  App.jsx           # Main app with tab navigation
  main.jsx          # Entry point
```

## Notes

- Fully offline capable — no API keys or backend needed
- All progress stored in localStorage
- Mobile-responsive design
