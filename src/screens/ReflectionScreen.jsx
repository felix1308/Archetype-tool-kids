import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, ChevronDown } from "lucide-react";
import { REFLECTION_QUESTIONS } from "../data/scenarios";

const ACCENT_COLORS = ["#8B5CF6", "#F43F5E", "#0EA5E9", "#10B981", "#F59E0B"];

export default function ReflectionScreen({ userName, onComplete }) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showHint, setShowHint] = useState(false);
  const [direction, setDirection] = useState(1);

  const question = REFLECTION_QUESTIONS[current];
  const total = REFLECTION_QUESTIONS.length;
  const progress = ((current + 1) / total) * 100;
  const currentAnswer = answers[question.id] || "";
  const hasAnswer = currentAnswer.trim().length >= 20;
  const accent = ACCENT_COLORS[current % ACCENT_COLORS.length];

  const navigate = (dir) => {
    setDirection(dir);
    setShowHint(false);
    if (dir === 1) {
      if (current < total - 1) setCurrent(current + 1);
      else onComplete(answers);
    } else {
      if (current > 0) setCurrent(current - 1);
    }
  };

  const handleSkip = () => {
    const updated = { ...answers, [question.id]: "" };
    setAnswers(updated);
    setDirection(1);
    setShowHint(false);
    if (current < total - 1) setCurrent(current + 1);
    else onComplete(updated);
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      padding: "72px 24px 48px", position: "relative", zIndex: 1,
    }}>

      {/* Progress */}
      <div style={{ maxWidth: 640, margin: "0 auto", width: "100%", marginBottom: 36 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div className="category-chip" style={{
            color: accent, borderColor: `${accent}30`, background: `${accent}0d`,
          }}>
            <span style={{
              width: 5, height: 5, borderRadius: "50%",
              background: accent, display: "inline-block",
            }} />
            Reflection
          </div>
          <span style={{
            fontFamily: "var(--font-display)", fontWeight: 700,
            fontSize: "0.88rem", color: "var(--text-muted)",
          }}>
            <span style={{ color: "var(--text-primary)" }}>{current + 1}</span>/{total}
          </span>
        </div>
        <div className="progress-bar-track">
          <motion.div
            className="progress-bar-fill"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      <div style={{ maxWidth: 640, margin: "0 auto", width: "100%", flex: 1 }}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={question.id}
            custom={direction}
            initial={{ opacity: 0, y: direction > 0 ? 24 : -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: direction > 0 ? -24 : 24 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >

            {/* Q number */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                background: `${accent}12`, border: `1px solid ${accent}30`,
                fontFamily: "var(--font-display)", fontWeight: 800,
                fontSize: "1rem", color: accent, letterSpacing: "-0.02em",
              }}>
                Q{current + 1}
              </div>
              <div className="label" style={{ color: accent }}>Open Reflection</div>
            </div>

            {/* Question */}
            <h2 style={{
              fontFamily: "var(--font-display)", fontWeight: 700,
              fontSize: "clamp(1.1rem, 2.5vw, 1.55rem)", lineHeight: 1.25,
              letterSpacing: "-0.02em", marginBottom: 24, color: "var(--text-primary)",
            }}>
              {question.question}
            </h2>

            {/* Hint toggle */}
            <button
              onClick={() => setShowHint(!showHint)}
              style={{
                display: "flex", alignItems: "center", gap: 7, marginBottom: 16,
                background: "transparent", border: "none", cursor: "pointer",
                color: "var(--text-muted)", fontFamily: "var(--font-body)", fontSize: "0.83rem",
                transition: "color 0.2s", padding: 0,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = accent)}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              <ChevronDown
                size={14}
                style={{
                  transform: showHint ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s",
                }}
              />
              {showHint ? "Hide hint" : "Show hint"}
            </button>

            <AnimatePresence>
              {showHint && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  style={{ overflow: "hidden", marginBottom: 16 }}
                >
                  <div style={{
                    padding: "12px 16px", borderRadius: 10,
                    background: `${accent}0a`, border: `1px solid ${accent}20`,
                    fontSize: "0.88rem", fontFamily: "var(--font-body)",
                    color: "var(--text-secondary)", lineHeight: 1.55,
                    fontStyle: "italic",
                  }}>
                    {question.hint}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Textarea */}
            <div style={{ position: "relative" }}>
              <textarea
                className="reflection-textarea"
                placeholder="Write freely — no judgment. Just be honest with yourself..."
                value={currentAnswer}
                onChange={(e) => setAnswers({ ...answers, [question.id]: e.target.value })}
                rows={5}
                style={{
                  borderColor: hasAnswer ? `${accent}50` : undefined,
                }}
              />
              {currentAnswer.trim().length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    position: "absolute", bottom: 14, right: 16,
                    display: "flex", alignItems: "center", gap: 5,
                    fontSize: "0.75rem", color: hasAnswer ? "#10B981" : "var(--text-muted)",
                    fontFamily: "var(--font-body)", fontWeight: 500,
                  }}
                >
                  {currentAnswer.trim().length} chars
                  {hasAnswer && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      style={{
                        width: 14, height: 14, borderRadius: "50%",
                        background: "#10B981",
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}
                    >
                      <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                        <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </div>

            {!hasAnswer && currentAnswer.trim().length > 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="body-sm"
                style={{ marginTop: 8 }}
              >
                Keep going — at least 20 characters for meaningful results.
              </motion.p>
            )}

          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div style={{ display: "flex", gap: 12, marginTop: 32, alignItems: "center" }}>
          {current > 0 && (
            <button className="btn btn-ghost" onClick={() => navigate(-1)} style={{ gap: 6, flexShrink: 0 }}>
              <ArrowLeft size={13} /> Back
            </button>
          )}
          <motion.button
            className="btn btn-primary"
            onClick={() => navigate(1)}
            disabled={!hasAnswer}
            whileHover={hasAnswer ? { scale: 1.02 } : {}}
            whileTap={hasAnswer ? { scale: 0.97 } : {}}
            style={{
              flex: 1, gap: 8,
              opacity: hasAnswer ? 1 : 0.35,
              cursor: hasAnswer ? "pointer" : "not-allowed",
            }}
          >
            {current === total - 1 ? "See My Archetype" : "Next Question"}
            <ArrowRight size={14} />
          </motion.button>
          <button className="btn btn-ghost" onClick={handleSkip} style={{ flexShrink: 0 }}>
            Skip
          </button>
        </div>

        {/* Dots */}
        <div style={{ display: "flex", gap: 6, marginTop: 24, justifyContent: "center" }}>
          {REFLECTION_QUESTIONS.map((q, i) => (
            <motion.div
              key={q.id}
              animate={{
                width: i === current ? 24 : 7,
                background: answers[q.id]?.trim().length >= 20
                  ? accent
                  : i === current
                  ? "rgba(255,255,255,0.45)"
                  : "rgba(255,255,255,0.12)",
              }}
              transition={{ duration: 0.3 }}
              style={{ height: 4, borderRadius: 2 }}
            />
          ))}
        </div>

        <motion.p
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="body-sm"
          style={{ marginTop: 20, textAlign: "center" }}
        >
          {[
            `No perfect answer, ${userName}. Just be real.`,
            "Your words here are the most important data.",
            "Think about what you actually do — not what sounds good.",
            "This one reveals a lot. Take your time.",
            "Last one. Make it count.",
          ][current]}
        </motion.p>

      </div>
    </div>
  );
}
