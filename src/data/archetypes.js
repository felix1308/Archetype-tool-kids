export const ARCHETYPES = {
  strategist: {
    id: "strategist",
    name: "The Strategist",
    tagline: "I bring clarity.",
    emoji: "🧠",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    accentColor: "#667eea",
    lightColor: "#e8e3ff",
    badge: "Clarity & Thinking",
    coreIdea:
      "You're the one who pauses when everyone else is rushing. While others react, you observe, analyze, and find the real pattern behind the noise. Your superpower is clarity — you cut through confusion and show people what's actually going on.",
    drive: "Understand, analyze, create clarity.",
    strengths: [
      "Deep thinking and pattern recognition",
      "Turning complex problems into clear steps",
      "Asking the questions others are afraid to ask",
      "Providing direction when others are confused",
    ],
    superpowers: [
      "You see connections others miss",
      "You're the calm brain in a storm",
      "People trust your judgment",
      "You make better long-term decisions",
    ],
    watchout: [
      "Overthinking can delay action",
      "You may frustrate people who want to 'just do it'",
      "Don't get stuck analyzing — act when ready",
    ],
    careers: ["Researcher", "Scientist", "Data Analyst", "Counselor", "Policy Maker", "Professor", "Writer", "Psychologist"],
    teamRole: "The Brain — defines direction and strategy",
    keyQuestion: "Is this actually true? Is this the wisest path?",
    famous: ["Sherlock Holmes", "Hermione Granger", "Elon Musk (planning phase)"],
    combo: {
      orchestrator: "Visionary Leader — thinks AND acts",
      builder: "Innovator — sees opportunities and designs systems for them",
      executor: "Thoughtful Specialist — understands deeply and executes precisely",
    },
  },

  orchestrator: {
    id: "orchestrator",
    name: "The Orchestrator",
    tagline: "I align and drive action.",
    emoji: "⚡",
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    accentColor: "#f5576c",
    lightColor: "#ffe3e8",
    badge: "Leadership & Alignment",
    coreIdea:
      "When there's confusion, chaos, or conflict — you step forward. You have a natural ability to read a room, bring people together, and move things in the right direction. You don't just lead when it's convenient; you lead when it's necessary.",
    drive: "Align, decide, mobilize.",
    strengths: [
      "Making decisions under pressure",
      "Bringing together people with different opinions",
      "Taking responsibility for outcomes",
      "Protecting and supporting your team",
    ],
    superpowers: [
      "You can rally a group behind a common goal",
      "You step up when nobody else will",
      "People feel safe and directed around you",
      "You make tough calls fairly",
    ],
    watchout: [
      "Control can tip into being bossy",
      "Watch out for taking too much on yourself",
      "Make sure you're leading WITH people, not over them",
    ],
    careers: ["Team Leader", "Project Manager", "Diplomat", "Lawyer", "Politician", "NGO Head", "School Captain", "Event Manager"],
    teamRole: "The Commander — aligns people and drives execution",
    keyQuestion: "Is this fair? Is everyone moving together?",
    famous: ["Barack Obama", "Malala Yousafzai", "Captain America"],
    combo: {
      strategist: "Visionary Leader — plans brilliantly and executes boldly",
      builder: "Business Leader — scales impact with great teams",
      executor: "Field Leader — leads from the front and delivers",
    },
  },

  builder: {
    id: "builder",
    name: "The Builder",
    tagline: "I create and grow value.",
    emoji: "🚀",
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    accentColor: "#4facfe",
    lightColor: "#e0f5ff",
    badge: "Growth & Value Creation",
    coreIdea:
      "You see possibilities where others see problems. You're not just a dreamer — you actually build things. You think in systems, opportunities, and scale. Where others ask 'is this possible?', you're already sketching how to make it happen.",
    drive: "Create, grow, scale.",
    strengths: [
      "Spotting opportunities nobody else notices",
      "Turning ideas into real systems and products",
      "Taking calculated risks with confidence",
      "Thinking about growth and long-term value",
    ],
    superpowers: [
      "You can turn a spark of an idea into something real",
      "You think bigger than what currently exists",
      "You create value for many, not just yourself",
      "You're comfortable with uncertainty",
    ],
    watchout: [
      "Growth without purpose can go wrong",
      "Don't skip the planning and people parts",
      "Make sure your ideas actually help people, not just look impressive",
    ],
    careers: ["Entrepreneur", "Startup Founder", "Product Designer", "Business Developer", "Investor", "Innovator", "Engineer", "App Developer"],
    teamRole: "The Engine — creates systems and drives growth",
    keyQuestion: "Can this be bigger? Can this create real value?",
    famous: ["Steve Jobs", "Ratan Tata", "Tony Stark"],
    combo: {
      strategist: "Innovator — designs future-proof systems",
      orchestrator: "Business Leader — builds empires with great teams",
      executor: "Maker — creates AND delivers with quality",
    },
  },

  executor: {
    id: "executor",
    name: "The Executor",
    tagline: "I make it happen.",
    emoji: "🎯",
    gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    accentColor: "#43e97b",
    lightColor: "#e0fff0",
    badge: "Execution & Delivery",
    coreIdea:
      "You are the one who actually gets things done. While others talk, plan, and dream — you roll up your sleeves and deliver. You take pride in quality, consistency, and reliability. The world RUNS because of people like you.",
    drive: "Implement, deliver, perfect.",
    strengths: [
      "Discipline and consistent follow-through",
      "Exceptional attention to detail",
      "Reliability — you do what you say",
      "Delivering high-quality outcomes every time",
    ],
    superpowers: [
      "Nothing stays 'just an idea' around you",
      "You're the person everyone can count on",
      "Your work speaks for itself",
      "You bring stability when things get shaky",
    ],
    watchout: [
      "Don't get so deep in the task you miss the bigger picture",
      "Routine can become a comfort zone — push yourself to evolve",
      "Speak up — your perspective is more valuable than you think",
    ],
    careers: ["Engineer", "Designer", "Artist", "Craftsperson", "Surgeon", "Chef", "Software Developer", "Architect", "Technician"],
    teamRole: "The Foundation — makes everything real and functional",
    keyQuestion: "Is this well made? Will this actually work?",
    famous: ["Cristiano Ronaldo", "A.P.J. Abdul Kalam", "Michael Jordan"],
    combo: {
      strategist: "Thoughtful Specialist — understands deeply, executes precisely",
      orchestrator: "Field Operator — leads by doing",
      builder: "Maker — creates AND delivers with mastery",
    },
  },
};

export const COMBO_LABELS = {
  strategist_orchestrator: "Visionary Leader",
  strategist_builder: "Innovator",
  strategist_executor: "Thoughtful Specialist",
  orchestrator_builder: "Business Leader",
  orchestrator_executor: "Field Leader",
  builder_executor: "Maker",
};

export function getComboLabel(primary, secondary) {
  const key1 = `${primary}_${secondary}`;
  const key2 = `${secondary}_${primary}`;
  return COMBO_LABELS[key1] || COMBO_LABELS[key2] || null;
}
