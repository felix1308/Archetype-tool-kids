import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";
import { SCENARIOS, SCENARIO_CATEGORIES } from "../data/scenarios";

const LETTERS = ["A", "B", "C", "D"];

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuestionScreen({ userName, onComplete }) {
  const [scenarios] = useState(() => {
    const selected = [];
    for (const cat of SCENARIO_CATEGORIES) {
      const catScenarios = SCENARIOS.filter((s) => s.category === cat.id);
      selected.push(...shuffleArray(catScenarios).slice(0, 3));
    }
    return selected;
  });

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [direction, setDirection] = useState(1);
  const [justAnswered, setJustAnswered] = useState(false);

  const scenario = scenarios[current];
  const totalScenarios = scenarios.length;
  const progress = ((current + (selected ? 1 : 0)) / totalScenarios) * 100;
  const cat = SCENARIO_CATEGORIES.find((c) => c.id === scenario.category);

  useEffect(() => {
    setSelected(answers[scenario.id] || null);
    setJustAnswered(false);
  }, [current]);

  const handleSelect = (option) => {
    if (selected) return;
    setSelected(option.archetype);
    setAnswers((prev) => ({ ...prev, [scenario.id]: option.archetype }));
    setJustAnswered(true);

    setTimeout(() => {
      if (current < totalScenarios - 1) {
        setDirection(1);
        setCurrent(current + 1);
      } else {
        const merged = { ...answers, [scenario.id]: option.archetype };
        onComplete(scenarios.map((s) => ({ scenarioId: s.id, archetype: merged[s.id] })).filter((a) => a.archetype));
      }
    }, 700);
  };

  const handlePrev = () => {
    if (current > 0) { setDirection(-1); setCurrent(current - 1); }
  };

  const handleNext = () => {
    if (selected && current < totalScenarios - 1) {
      setDirection(1); setCurrent(current + 1);
    } else if (selected && current === totalScenarios - 1) {
      const allAnswers = scenarios.map((s) => ({ scenarioId: s.id, archetype: answers[s.id] })).filter((a) => a.archetype);
      onComplete(allAnswers);
    }
  };

  const catColorMap = {
    school: "#8B5CF6",
    home: "#0EA5E9",
    family_trip: "#F59E0B",
    extracurricular: "#10B981",
  };
  const catColor = catColorMap[cat.id] || "#8B5CF6";

  return (
    <div style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      padding: "72px 24px 48px", position: "relative", zIndex: 1,
    }}>

      {/* Top bar */}
      <div style={{ maxWidth: 680, margin: "0 auto", width: "100%", marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <div className="category-chip" style={{
            color: catColor,
            borderColor: `${catColor}30`,
            background: `${catColor}0d`,
          }}>
            <span style={{
              width: 5, height: 5, borderRadius: "50%",
              background: catColor, display: "inline-block",
              boxShadow: `0 0 6px ${catColor}`,
            }} />
            {cat.label}
          </div>
          <div style={{
            fontFamily: "var(--font-display)", fontWeight: 700,
            fontSize: "0.88rem", color: "var(--text-muted)",
          }}>
            <span style={{ color: "var(--text-primary)", fontSize: "1rem" }}>{current + 1}</span>
            <span style={{ margin: "0 3px" }}>/</span>
            {totalScenarios}
          </div>
        </div>
        <div className="progress-bar-track">
          <motion.div
            className="progress-bar-fill"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 680, margin: "0 auto", width: "100%", flex: 1 }}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={scenario.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >

            {/* Scenario card */}
            <div style={{
              padding: "28px 32px", marginBottom: 16,
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 20,
              borderLeft: `3px solid ${catColor}60`,
            }}>
              <div style={{ marginBottom: 16 }}>
                <p className="label" style={{ marginBottom: 10, color: catColor, letterSpacing: "0.1em" }}>
                  {cat.label} · Scenario {current + 1}
                </p>
                <h2 style={{
                  fontFamily: "var(--font-display)", fontWeight: 700,
                  fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)", lineHeight: 1.2,
                  letterSpacing: "-0.02em", marginBottom: 14, color: "var(--text-primary)",
                }}>
                  {scenario.title}
                </h2>
                <p style={{
                  fontFamily: "var(--font-body)", fontSize: "0.93rem",
                  color: "var(--text-secondary)", lineHeight: 1.7,
                  marginBottom: 16,
                }}>
                  {scenario.story}
                </p>
              </div>

              <div style={{
                padding: "14px 18px",
                background: `${catColor}0a`,
                borderRadius: 12,
                border: `1px solid ${catColor}20`,
              }}>
                <p style={{
                  fontFamily: "var(--font-display)", fontWeight: 600,
                  fontSize: "0.95rem", color: "var(--text-primary)", lineHeight: 1.45,
                }}>
                  {scenario.question}
                </p>
              </div>
            </div>

            {/* Options */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {scenario.options.map((option, i) => {
                const isSelected = selected === option.archetype;
                const isOther = selected && !isSelected;

                return (
                  <motion.button
                    key={option.archetype}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: isOther ? 0.35 : 1, y: 0 }}
                    transition={{ duration: 0.22, delay: i * 0.05 }}
                    className={`option-card ${isSelected ? "selected" : ""}`}
                    onClick={() => handleSelect(option)}
                    style={{ display: "flex", alignItems: "center", cursor: selected ? "default" : "pointer" }}
                    whileHover={!selected ? { x: 4 } : {}}
                  >
                    <span className="option-letter">{LETTERS[i]}</span>
                    <span style={{ flex: 1 }}>{option.text}</span>
                    <div className="option-check">
                      <Check size={11} color="white" strokeWidth={3} />
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Confirm flash */}
            <AnimatePresence>
              {justAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  style={{
                    marginTop: 14, textAlign: "center",
                    color: "var(--text-muted)", fontSize: "0.82rem",
                    fontFamily: "var(--font-body)", letterSpacing: "0.04em",
                  }}
                >
                  Advancing...
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div style={{ display: "flex", gap: 14, marginTop: 28, alignItems: "center", justifyContent: "space-between" }}>
          <button
            className="btn btn-ghost"
            onClick={handlePrev}
            disabled={current === 0}
            style={{ opacity: current === 0 ? 0.25 : 1, gap: 6 }}
          >
            <ArrowLeft size={14} /> Previous
          </button>

          {/* Progress dots */}
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            {scenarios.map((s, i) => (
              <motion.div
                key={s.id}
                animate={{
                  width: i === current ? 20 : 6,
                  background: answers[s.id]
                    ? "#6D28D9"
                    : i === current
                    ? "rgba(255,255,255,0.45)"
                    : "rgba(255,255,255,0.12)",
                }}
                transition={{ duration: 0.3 }}
                style={{ height: 4, borderRadius: 2 }}
              />
            ))}
          </div>

          <button
            className="btn btn-secondary"
            onClick={handleNext}
            disabled={!selected}
            style={{ opacity: selected ? 1 : 0.3, gap: 6 }}
          >
            {current === totalScenarios - 1 ? "Finish" : "Next"}
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
