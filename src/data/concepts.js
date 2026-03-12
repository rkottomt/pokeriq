export const concepts = [
  {
    id: "preflop-fundamentals",
    title: "Preflop Fundamentals",
    category: "Preflop Fundamentals",
    difficulty: "Beginner",
    content: `Preflop play is the foundation of winning poker strategy. Every hand begins with a decision about whether to enter the pot and how to enter it. The key principles are:

**Opening Ranges:** Your opening range should be tighter from early positions (UTG) and wider from late positions (CO, BTN). In 6-max, a typical UTG range is around 15-18% of hands, while BTN can open 40-50%.

**Hand Categories:** Premium pairs (AA-QQ) and strong broadway hands (AK, AKs) are always raises. Suited connectors and small pairs are positional opens best played from late position. Offsuit hands lose value quickly and should be played selectively.

**Sizing:** Standard open raises are 2.5-3BB. Adjust up in live games or against many callers. From the small blind, consider using a larger size (3-3.5x) since you'll be out of position post-flop.`,
    keyRules: [
      "Tighter ranges from early position, wider from late position",
      "Never open-limp — always raise or fold",
      "Position determines the profitability of marginal hands",
      "Premium hands (AA-QQ, AK) are always raises from any position",
      "Suited connectors gain value with position and deep stacks"
    ],
    exampleScenarioId: "pf-06",
    relatedConceptIds: ["positional-awareness", "hand-selection"]
  },
  {
    id: "positional-awareness",
    title: "Positional Awareness",
    category: "Positional Awareness",
    difficulty: "Beginner",
    content: `Position is the single most important factor in poker profitability. Acting last gives you more information, more control over pot size, and more bluffing opportunities.

**Why Position Matters:** When you act last, you see what every opponent does before making your decision. This information asymmetry is worth a significant amount of EV. Studies of large databases show that the Button wins more money than any other position, even accounting for the blinds.

**Positional Categories:** In 6-max, positions from earliest to latest are: UTG, HJ (Hijack), CO (Cutoff), BTN (Button), SB (Small Blind), BB (Big Blind). The BTN is the most profitable, SB is typically the biggest loser.

**Adjustments:** Open wider from late position, play more pots in position, and avoid marginal spots out of position. In position, you can play a wider range of hands profitably because you can control the pot size and extract more value.`,
    keyRules: [
      "The Button is the most profitable position",
      "Act last = more information = better decisions",
      "Expand your range in late position, tighten in early position",
      "Avoid cold-calling out of position with marginal hands",
      "Position advantage persists through all post-flop streets"
    ],
    exampleScenarioId: "pf-09",
    relatedConceptIds: ["preflop-fundamentals", "blind-defense"]
  },
  {
    id: "three-betting",
    title: "3-Betting Strategy",
    category: "Preflop Fundamentals",
    difficulty: "Intermediate",
    content: `A 3-bet is a re-raise of an initial raise. Building a balanced 3-betting range is crucial for winning poker.

**Value 3-Bets:** Hands like AA, KK, QQ, AKs, and AKo should always be 3-bet for value. These hands want to build the pot preflop because they have significant equity advantages.

**Bluff 3-Bets:** Hands like A5s-A2s, suited connectors on the edge of your calling range, and hands that block villain's continuing range make good 3-bet bluffs. These hands benefit from fold equity and play decently when called.

**Sizing:** In position, 3-bet to 3x the open. Out of position, 3-bet to 3.5-4x. Against multiple callers, size up further. The goal is to make it expensive for opponents to see a flop while getting good value with your premium hands.`,
    keyRules: [
      "3-bet premium hands (QQ+, AK) for value from all positions",
      "Add bluff 3-bets with suited aces (A5s-A2s) and suited connectors",
      "Size larger out of position (3.5-4x) than in position (3x)",
      "3-bet more frequently against late position opens",
      "From SB, prefer 3-bet or fold over flatting"
    ],
    exampleScenarioId: "pf-01",
    relatedConceptIds: ["preflop-fundamentals", "four-betting"]
  },
  {
    id: "four-betting",
    title: "4-Bet and 5-Bet Pots",
    category: "Preflop Fundamentals",
    difficulty: "Advanced",
    content: `4-bet pots (re-raising a 3-bet) are the most strategically complex preflop situations. Understanding when to 4-bet for value vs as a bluff is essential.

**Value 4-Bets:** AA, KK, and QQ are always value 4-bets. AKs is a value 4-bet in most situations. AKo can be either a call or 4-bet depending on position and opponent.

**Bluff 4-Bets:** A5s is the ideal 4-bet bluff — the ace blocks AA/AK, it's suited for equity when called, and it's too weak to profitably flat a 3-bet. Other candidates include A4s, A3s, and occasionally suited connectors.

**Stack Depth:** At 100BB, a 4-bet to ~22BB leaves you committed if you face a 5-bet. Know when your 4-bet is a setup for shoving and when it's designed to fold to a 5-bet.`,
    keyRules: [
      "4-bet AA, KK, QQ, AKs for value against all 3-bets",
      "Use A5s-A2s as 4-bet bluffs (ace blocker + suited equity)",
      "At 100BB, 4-betting to ~22BB effectively commits you vs a shove",
      "Against tight 3-bettors, widen your folding range",
      "5-bet shove AKs at 100BB effective — don't flat 4-bets OOP"
    ],
    exampleScenarioId: "pf-05",
    relatedConceptIds: ["three-betting", "blocker-effects"]
  },
  {
    id: "blind-defense",
    title: "Blind Defense",
    category: "Preflop Fundamentals",
    difficulty: "Beginner",
    content: `Defending your blinds correctly is one of the most impactful improvements for your win rate. Under-defending bleeds money; over-defending creates post-flop problems.

**BB Defense vs Button:** You should defend ~60-65% of hands vs a BTN open in the BB. You're getting a great price (calling 1.5-2BB to win 4-5BB) and closing the action.

**BB Defense vs UTG:** Tighten considerably — defend ~30-35% of hands. UTG ranges are stronger, and you'll be out of position the entire hand.

**SB Strategy:** From the SB, play a 3-bet or fold strategy in most games. Flat calling from the SB is problematic because you'll be out of position against both the raiser and the BB. Exceptions exist in passive games.`,
    keyRules: [
      "Defend BB wide vs late position opens (60%+ vs BTN)",
      "Tighten BB defense against early position opens (30-35%)",
      "SB should mostly 3-bet or fold, not flat call",
      "Suited hands gain significant defensive value",
      "Don't fold any hand with decent equity at the right price"
    ],
    exampleScenarioId: "pf-04",
    relatedConceptIds: ["positional-awareness", "pot-odds"]
  },
  {
    id: "continuation-betting",
    title: "Continuation Betting",
    category: "Bet Sizing Theory",
    difficulty: "Intermediate",
    content: `A continuation bet (c-bet) is a bet made by the preflop aggressor on the flop. Modern GTO strategy has moved away from "always c-bet" toward a more nuanced approach based on board texture.

**Dry Boards (A72r, K83r, Q52r):** Bet small (25-33% pot) with a very high frequency. These boards favor the raiser's range, and small bets are efficient because villain's calling range is inelastic.

**Wet Boards (JT8, QJ9, 875):** Bet larger (66-75% pot) with a lower frequency. These boards connect with villain's calling range, so you need stronger hands to bet and larger sizing to charge draws.

**Board Texture is King:** The board determines everything about your c-bet strategy — not your hand. On dry boards, bet weak hands as bluffs. On wet boards, only bet strong hands and draws.`,
    keyRules: [
      "Dry boards → small sizing, high frequency",
      "Wet boards → large sizing, low frequency",
      "Board texture matters more than hand strength for c-bet decisions",
      "Check your entire range OOP on boards favoring the caller",
      "In 3-bet pots, c-bet more aggressively on high boards"
    ],
    exampleScenarioId: "fl-01",
    relatedConceptIds: ["board-texture", "bet-sizing"]
  },
  {
    id: "bet-sizing",
    title: "Bet Sizing Theory",
    category: "Bet Sizing Theory",
    difficulty: "Intermediate",
    content: `Bet sizing in poker is both an art and a science. The right sizing maximizes your expected value by either extracting maximum from worse hands or achieving maximum fold equity.

**Small Sizing (25-33% pot):** Used on static, dry boards where the range of hands villain will call with is inelastic. Small bets risk little while achieving high fold equity.

**Medium Sizing (50-66% pot):** The standard in most situations. Balances value extraction with fold equity on moderately textured boards.

**Large Sizing (75-100% pot):** Used on dynamic boards with many draws, in polarized spots (value or bluff), and when stacks are deep relative to the pot.

**Overbetting (>100% pot):** Reserved for extremely polarized situations — you have the nuts or air, and villain has a capped range. The nuts benefit from massive sizing because villain has hands too strong to fold.`,
    keyRules: [
      "Match sizing to board texture, not hand strength",
      "Dry boards → small bets; Wet boards → large bets",
      "Overbet when you're polarized and villain's range is capped",
      "Multiway pots → use larger sizing to thin the field",
      "River sizing depends on whether you're value betting or bluffing"
    ],
    exampleScenarioId: "fl-05",
    relatedConceptIds: ["continuation-betting", "board-texture"]
  },
  {
    id: "board-texture",
    title: "Board Texture Reading",
    category: "Board Texture Reading",
    difficulty: "Intermediate",
    content: `Board texture refers to how the community cards interact with each other and with players' likely ranges. Reading board texture correctly is essential for making optimal decisions.

**Dry Boards:** Few draws possible, cards widely spaced, rainbow. Examples: K72r, A83r, Q52r. These favor the pre-flop raiser because they connect with their premium hands.

**Wet Boards:** Many draws possible, cards connected and/or suited. Examples: JT8hh, QJ9ss, 876. These favor the caller's range because they connect with suited connectors and pairs.

**Dynamic vs Static:** Dynamic boards have many turn cards that change the relative hand strengths (wet boards). Static boards have few such cards (dry boards). This distinction drives your entire strategy.`,
    keyRules: [
      "Dry/static → bet small, bet often, little changes on later streets",
      "Wet/dynamic → bet large, protect equity, many cards change things",
      "High boards (A, K high) favor the raiser; Low boards favor the caller",
      "Monotone boards (all one suit) drastically change strategy",
      "Paired boards favor the raiser and allow high c-bet frequency"
    ],
    exampleScenarioId: "fl-02",
    relatedConceptIds: ["continuation-betting", "bet-sizing"]
  },
  {
    id: "bluffing",
    title: "Bluffing & Semi-Bluffing",
    category: "Bluffing & Semi-Bluffing",
    difficulty: "Advanced",
    content: `Bluffing is the act of betting or raising with a hand that isn't likely the best, aiming to make better hands fold. Semi-bluffing adds the dimension of having equity when called.

**Pure Bluffs:** Betting with no chance to improve. Best on the river when you have zero showdown value. Choose bluffs that block villain's calling hands or unblock their folding hands.

**Semi-Bluffs:** Betting with drawing hands that can improve to the best hand. Flush draws, straight draws, and especially combo draws are the best semi-bluff candidates. You win by either getting folds or hitting your draw.

**Bluff Selection:** Choose bluffs that tell a coherent story matching the action. Don't bluff with hands that have showdown value (those should check/call). Bluff with hands at the bottom of your range that have no other way to win.`,
    keyRules: [
      "Semi-bluffs are always preferred over pure bluffs when possible",
      "Bluff with hands that have no showdown value",
      "Choose bluffs with good blockers (blocking villain's strong hands)",
      "The number of bluffs should balance with your value bets",
      "Tell a consistent story — your bluff line should make sense"
    ],
    exampleScenarioId: "fl-03",
    relatedConceptIds: ["semi-bluffing", "fold-equity"]
  },
  {
    id: "pot-odds",
    title: "Pot Odds & Equity",
    category: "Pot Odds & Equity",
    difficulty: "Beginner",
    content: `Pot odds compare the current size of the pot to the cost of a contemplated call. This is the fundamental mathematical concept that underpins all poker decisions.

**Calculating Pot Odds:** If the pot is 20BB and villain bets 10BB, you must call 10 to win 30 — pot odds of 3:1, or you need 25% equity.

**Counting Outs:** Flush draws have ~9 outs (~36% equity on the flop, ~19% on the turn). Open-ended straight draws have ~8 outs (~32% flop, ~17% turn). Gutshots have ~4 outs (~17% flop, ~9% turn).

**Implied Odds:** When you expect to win more money on future streets if you hit your draw, your effective odds are better than the direct pot odds. Implied odds are strongest when your draw is hidden and stacks are deep.`,
    keyRules: [
      "Pot odds = cost to call / (pot + cost to call)",
      "Compare pot odds to your hand's equity to decide calls",
      "Flush draw = ~9 outs; OESD = ~8 outs; Gutshot = ~4 outs",
      "Rule of 2 and 4: multiply outs × 2 for one card, × 4 for two cards",
      "Factor in implied odds when draws are hidden and stacks are deep"
    ],
    exampleScenarioId: "tu-14",
    relatedConceptIds: ["implied-odds", "drawing-hands"]
  },
  {
    id: "hand-reading",
    title: "Hand Reading",
    category: "Hand Reading",
    difficulty: "Advanced",
    content: `Hand reading is the process of narrowing down your opponent's possible holdings based on their actions at each decision point. It's the most important advanced poker skill.

**Range-Based Thinking:** Don't try to put your opponent on one specific hand. Instead, assign them a range of hands and narrow it as the hand progresses. Each action they take eliminates some hands and weights others.

**Pre-flop Ranges:** An UTG open range is ~15-18% of hands. A BTN open is ~40-50%. A 3-bet from the blinds is ~8-12%. Start with these baseline ranges and adjust for opponent tendencies.

**Post-flop Narrowing:** When villain calls a bet, remove hands they would fold or raise. When they raise, remove hands they would call or fold. When they check, remove hands they would bet. Each action provides information.`,
    keyRules: [
      "Think in ranges, not specific hands",
      "Each action narrows the range — track eliminations",
      "Pre-flop position defines the starting range",
      "Bet size tells: small bets = merged range; large bets = polarized range",
      "Absence of action tells a story too — what didn't they do?"
    ],
    exampleScenarioId: "ri-08",
    relatedConceptIds: ["range-analysis", "exploitative-adjustments"]
  },
  {
    id: "exploitative-adjustments",
    title: "Exploitative Adjustments",
    category: "Exploitative Adjustments",
    difficulty: "Expert",
    content: `While GTO (Game Theory Optimal) play is unexploitable, exploitative play maximizes EV against opponents who deviate from GTO. In practice, especially in live games, exploitative adjustments are where the real money is.

**Against Tight Players:** Steal blinds more aggressively, bluff more on the river, and give up thin value bets. Tight players fold too often, making bluffs profitable.

**Against Loose-Passive Players (Calling Stations):** Value bet thinner, reduce bluffing frequency, and bet larger for value. These opponents call too much, making bluffs unprofitable but thin value bets highly profitable.

**Against Aggressive Players:** Widen your calling range, set more traps by slow-playing, and let them bluff into you. Aggressive players bet too often, making calling more profitable than raising.`,
    keyRules: [
      "Against tight players: bluff more, value bet less thin",
      "Against calling stations: value bet thin, stop bluffing",
      "Against maniacs: call wider, trap more, let them bluff",
      "Against nits: steal blinds relentlessly, fold to their aggression",
      "Adjust one variable at a time — don't over-correct"
    ],
    exampleScenarioId: "fl-20",
    relatedConceptIds: ["hand-reading", "gto-basics"]
  },
  {
    id: "check-raising",
    title: "Check-Raising Strategy",
    category: "Bluffing & Semi-Bluffing",
    difficulty: "Advanced",
    content: `Check-raising is one of the most powerful plays in poker, combining deception with aggression. It's primarily used from out-of-position to compensate for positional disadvantage.

**Value Check-Raises:** Use with strong hands (sets, two pair, overpairs on dry boards) to build the pot. The best value check-raises are on boards where villain will c-bet frequently with a wide range.

**Bluff Check-Raises:** Use with strong draws (flush draws, combo draws, open-enders) that have backup equity. The ideal bluff check-raise has 10+ outs and can continue the story on the turn.

**Frequency:** In GTO, the BB check-raises the flop about 8-12% of the time. This consists of roughly 1/3 value and 2/3 bluffs to stay balanced.`,
    keyRules: [
      "Check-raise for value with sets and strong two pair on dry boards",
      "Check-raise bluff with combo draws (flush + straight draw)",
      "Best check-raise boards are ones where villain c-bets wide",
      "Balance roughly 2:1 bluffs to value when check-raising",
      "Follow through on turn — don't check-raise flop and give up turn"
    ],
    exampleScenarioId: "fl-03",
    relatedConceptIds: ["bluffing", "continuation-betting"]
  },
  {
    id: "multiway-pots",
    title: "Multiway Pot Strategy",
    category: "Bet Sizing Theory",
    difficulty: "Intermediate",
    content: `Multiway pots (3+ players) require significant strategic adjustments from heads-up play. The key principle: the more players, the stronger your hand needs to be.

**Tighter Ranges:** In multiway pots, the probability that at least one opponent has a strong hand increases dramatically. Reduce bluffing and increase your value betting threshold.

**Larger Sizing:** When betting into multiple opponents, size up to compensate for the increased chance of being called. A 2/3 to 3/4 pot bet is typical in multiway spots.

**Position Amplified:** Position is even more valuable multiway. Acting last lets you see what all opponents do before deciding. Avoid playing marginal hands OOP in multiway pots.`,
    keyRules: [
      "Reduce bluffing frequency — someone usually has something",
      "Bet larger to thin the field and charge draws",
      "You need a stronger hand to bet multiway vs heads-up",
      "Position is amplified — play tighter from early positions",
      "Draws are less valuable multiway (worse implied odds per player)"
    ],
    exampleScenarioId: "fl-06",
    relatedConceptIds: ["bet-sizing", "equity-protection"]
  },
  {
    id: "river-strategy",
    title: "River Play",
    category: "Hand Reading",
    difficulty: "Advanced",
    content: `The river is the final and most important street. All draws have resolved, and the decision is purely about range analysis and bet sizing.

**Value Betting:** On the river, only bet if you expect to be called by worse more than 50% of the time. This is the definition of a value bet on the last street.

**Bluffing:** Choose bluffs that block villain's calling hands (blocking top pair combos) or unblock their folding hands. The number of bluffs should balance your value bets based on your sizing.

**Bluff Catching:** When facing a river bet, calculate pot odds and determine if villain has enough bluffs in their range to justify a call. Use the hand history to estimate their value-to-bluff ratio.`,
    keyRules: [
      "Value bet if called by worse hands >50% of the time",
      "Select bluffs with good blockers to villain's calling range",
      "Bluff catch with the right frequency based on pot odds",
      "Pot-sized bets → you need to be good 33% of the time to call",
      "Trust your read — river decisions are the most profitable to get right"
    ],
    exampleScenarioId: "ri-01",
    relatedConceptIds: ["bluff-catching", "thin-value"]
  },
  {
    id: "pot-control",
    title: "Pot Control",
    category: "Bet Sizing Theory",
    difficulty: "Beginner",
    content: `Pot control is the strategy of keeping the pot small when you have a medium-strength hand that can't handle a large pot. It's about matching your hand strength to the pot size.

**When to Control:** With hands like top pair weak kicker, middle pair, or underpairs on wet boards. These hands have showdown value but don't want to play for stacks.

**How to Control:** Check instead of betting, call instead of raising, and use small sizing when you do bet. Avoid bloating the pot with hands that can only beat bluffs.

**When NOT to Control:** Don't pot control with strong hands (sets, two pair) or pure draws (flush draws, straight draws). Strong hands should build the pot; draws should semi-bluff to maximize fold equity.`,
    keyRules: [
      "Keep pots small with medium-strength hands",
      "Check to control when you're unsure if you're ahead",
      "Don't pot control with the nuts — build the pot",
      "Don't pot control with draws — semi-bluff instead",
      "Position helps pot control — checking IP controls the pot naturally"
    ],
    exampleScenarioId: "tu-05",
    relatedConceptIds: ["medium-strength-hands", "bet-sizing"]
  }
];

export default concepts;
