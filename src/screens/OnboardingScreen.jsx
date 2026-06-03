import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";

export default function OnboardingScreen({ onComplete }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ name: "", grade: "" });
  const [direction, setDirection] = useState(1);

  const grades = ["Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"];

  const isStepValid = () => {
    if (step === 0) return data.name.trim().length >= 2;
    if (step === 1) return data.grade !== "";
    return true;
  };

  const handleNext = () => {
    if (!isStepValid()) return;
    if (step < 2) { setDirection(1); setStep(step + 1); }
    else onComplete(data);
  };

  const handleBack = () => {
    if (step > 0) { setDirection(-1); setStep(step - 1); }
  };

  const pageVariants = {
    initial: (d) => ({ opacity: 0, x: d * 32 }),
    animate: { opacity: 1, x: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
    exit: (d) => ({ opacity: 0, x: d * -32, transition: { duration: 0.25 } }),
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      padding: "80px 24px 60px", position: "relative", zIndex: 1,
    }}>
      <div style={{ maxWidth: 520, width: "100%" }}>

        {/* Step indicator */}
        <div style={{ display: "flex", gap: 6, marginBottom: 52, justifyContent: "center" }}>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{
                width: i === step ? 32 : 8,
                background: i < step ? "#6D28D9" : i === step ? "#8B5CF6" : "rgba(255,255,255,0.12)",
              }}
              transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
              style={{ height: 4, borderRadius: 2 }}
            />
          ))}
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div key={step} custom={direction} variants={pageVariants} initial="initial" animate="animate" exit="exit">

            {step === 0 && (
              <div>
                <p className="label" style={{ marginBottom: 16 }}>Step 1 of 3</p>
                <h2 className="display-lg" style={{ marginBottom: 10 }}>What's your name?</h2>
                <p className="body-lg" style={{ marginBottom: 36, fontSize: "0.95rem" }}>
                  We'll personalize your results for you.
                </p>
                <input
                  className="premium-input"
                  type="text"
                  placeholder="Your first name..."
                  value={data.name}
                  autoFocus
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                  onKeyDown={(e) => e.key === "Enter" && handleNext()}
                />
              </div>
            )}

            {step === 1 && (
              <div>
                <p className="label" style={{ marginBottom: 16 }}>Step 2 of 3</p>
                <h2 className="display-lg" style={{ marginBottom: 10 }}>Which grade are you in?</h2>
                <p className="body-lg" style={{ marginBottom: 36, fontSize: "0.95rem" }}>
                  Helps us tailor the scenarios to your world.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: 10 }}>
                  {grades.map((g, i) => (
                    <motion.button
                      key={g}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.3 }}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setData({ ...data, grade: g })}
                      style={{
                        padding: "14px", borderRadius: 12, cursor: "pointer",
                        fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.9rem",
                        transition: "all 0.2s",
                        background: data.grade === g ? "rgba(109,40,217,0.18)" : "rgba(255,255,255,0.04)",
                        border: `1px solid ${data.grade === g ? "rgba(139,92,246,0.6)" : "rgba(255,255,255,0.08)"}`,
                        color: data.grade === g ? "#C4B5FD" : "var(--text-secondary)",
                        boxShadow: data.grade === g ? "0 0 0 1px rgba(109,40,217,0.2)" : "none",
                      }}
                    >
                      {g}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <p className="label" style={{ marginBottom: 16 }}>Step 3 of 3</p>
                <h2 className="display-lg" style={{ marginBottom: 10 }}>
                  Ready,{" "}
                  <span className="gradient-text-violet">{data.name}</span>?
                </h2>
                <p className="body-lg" style={{ marginBottom: 32, fontSize: "0.95rem" }}>
                  Here's what you're about to do.
                </p>

                {[
                  { num: "12", label: "Scenario Questions", desc: "Four real-life settings — pick what feels most natural to you" },
                  { num: "5", label: "Reflection Prompts", desc: "Short open-ended questions to understand how you think and decide" },
                  { num: "1", label: "Archetype Result", desc: "Your primary + secondary archetype with a full personalized breakdown" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      display: "flex", alignItems: "flex-start", gap: 18, marginBottom: 14,
                      padding: "18px 20px", borderRadius: 14,
                      background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                    }}
                  >
                    <div style={{
                      minWidth: 44, height: 44, borderRadius: 12, flexShrink: 0,
                      background: "rgba(109,40,217,0.12)", border: "1px solid rgba(139,92,246,0.25)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--font-display)", fontWeight: 800,
                      fontSize: "1.2rem", color: "#A78BFA", letterSpacing: "-0.03em",
                    }}>
                      {item.num}
                    </div>
                    <div>
                      <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.93rem", marginBottom: 4 }}>{item.label}</div>
                      <div className="body-sm">{item.desc}</div>
                    </div>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45 }}
                  style={{
                    marginTop: 8, padding: "14px 18px", borderRadius: 12,
                    background: "rgba(139,92,246,0.07)", border: "1px solid rgba(139,92,246,0.2)",
                    fontSize: "0.85rem", color: "rgba(196,181,253,0.85)",
                    fontFamily: "var(--font-body)", lineHeight: 1.55,
                  }}
                >
                  <strong style={{ color: "#C4B5FD" }}>Important:</strong> No right or wrong answers. The most accurate results come from your first instinct — not what sounds impressive.
                </motion.div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div style={{ display: "flex", gap: 12, marginTop: 40, alignItems: "center" }}>
          {step > 0 && (
            <motion.button
              className="btn btn-ghost"
              onClick={handleBack}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ gap: 6, flexShrink: 0 }}
            >
              <ArrowLeft size={14} /> Back
            </motion.button>
          )}
          <motion.button
            className="btn btn-primary"
            onClick={handleNext}
            disabled={!isStepValid()}
            whileHover={isStepValid() ? { scale: 1.02 } : {}}
            whileTap={isStepValid() ? { scale: 0.97 } : {}}
            style={{
              flex: 1, gap: 8,
              opacity: isStepValid() ? 1 : 0.35,
              cursor: isStepValid() ? "pointer" : "not-allowed",
            }}
          >
            {step === 2 ? "Start Assessment" : "Continue"}
            <ArrowRight size={15} />
          </motion.button>
        </div>

      </div>
    </div>
  );
}
