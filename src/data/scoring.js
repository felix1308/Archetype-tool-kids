export function computeScores(mcqAnswers, reflectionAnalysis) {
  // mcqAnswers: array of { scenarioId, archetype }
  // reflectionAnalysis: { strategist, orchestrator, builder, executor } weights from AI/keyword scoring

  const base = { strategist: 0, orchestrator: 0, builder: 0, executor: 0 };

  // MCQ: each answer = +1
  for (const answer of mcqAnswers) {
    if (base[answer.archetype] !== undefined) {
      base[answer.archetype] += 1;
    }
  }

  // Reflection: add weighted scores (0–2 per question per archetype)
  if (reflectionAnalysis) {
    for (const arch of Object.keys(base)) {
      base[arch] += reflectionAnalysis[arch] || 0;
    }
  }

  return base;
}

export function rankArchetypes(scores) {
  return Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .map(([archetype, score]) => ({ archetype, score }));
}

// Keyword-based reflection scoring (client-side fallback when no AI)
const KEYWORDS = {
  strategist: [
    "analyze", "understand", "think", "plan", "long-term", "system", "pattern",
    "clarity", "research", "study", "strategy", "why", "root cause", "deep",
    "insight", "data", "reflect", "assess", "investigate", "question",
  ],
  orchestrator: [
    "team", "together", "everyone", "people", "lead", "coordinate", "group",
    "align", "fair", "responsibility", "motivate", "involve", "gather", "meeting",
    "communicate", "discuss", "delegate", "support", "organize", "unite",
  ],
  builder: [
    "create", "build", "design", "system", "solution", "idea", "product",
    "grow", "scale", "opportunity", "innovate", "invent", "develop", "tool",
    "startup", "business", "value", "profit", "expand", "resource",
  ],
  executor: [
    "do", "start", "finish", "complete", "action", "work", "deliver",
    "quality", "discipline", "practice", "step by step", "consistent",
    "hands-on", "detail", "implement", "execute", "result", "perform",
    "get it done", "focus",
  ],
};

export function scoreReflectionByKeywords(text) {
  const lower = text.toLowerCase();
  const scores = { strategist: 0, orchestrator: 0, builder: 0, executor: 0 };

  for (const [arch, words] of Object.entries(KEYWORDS)) {
    for (const word of words) {
      if (lower.includes(word)) {
        scores[arch] += 0.5;
      }
    }
    // Cap per question at 2
    scores[arch] = Math.min(scores[arch], 2);
  }

  return scores;
}

export function aggregateReflectionScores(perQuestionScores) {
  const total = { strategist: 0, orchestrator: 0, builder: 0, executor: 0 };
  for (const q of perQuestionScores) {
    for (const arch of Object.keys(total)) {
      total[arch] += q[arch] || 0;
    }
  }
  return total;
}
