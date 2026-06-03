import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STEPS = [
  { label: "Reading scenario responses", duration: 1200 },
  { label: "Analyzing behavioral patterns", duration: 1400 },
  { label: "Mapping your thinking style", duration: 1300 },
  { label: "Weighing reflection depth", duration: 1100 },
  { label: "Identifying archetype signals", duration: 1500 },
  { label: "Calculating primary archetype", duration: 1200 },
  { label: "Building your personal report", duration: 900 },
];

export default function LoadingScreen({ userName, onDone }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let elapsed = 0;
    const total = STEPS.reduce((s, st) => s + st.duration, 0);
    let currentStep = 0;
    let stepElapsed = 0;

    const interval = setInterval(() => {
      elapsed += 60;
      stepElapsed += 60;

      setProgress(Math.min((elapsed / total) * 100, 98));

      if (stepElapsed >= STEPS[currentStep].duration && currentStep < STEPS.length - 1) {
        stepElapsed = 0;
        currentStep++;
        setStepIndex(currentStep);
      }
    }, 60);

    const timeout = setTimeout(() => {
      clearInterval(interval);
      setProgress(100);
      setTimeout(() => onDone(), 600);
    }, total + 200);

    return () => { clearInterval(interval); clearTimeout(timeout); };
  }, []);

  return (
    <div style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "40px 24px", position: "relative", zIndex: 1,
    }}>

      {/* Animated radial burst */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            style={{
              position: "absolute",
              width: 320, height: 320, borderRadius: "50%",
              border: "1px solid rgba(109,40,217,0.15)",
            }}
            animate={{ scale: [1, 2.4], opacity: [0.5, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 1, ease: "easeOut" }}
          />
        ))}
      </div>

      <div style={{ maxWidth: 420, width: "100%", textAlign: "center", position: "relative", zIndex: 1 }}>

        {/* Central orb */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 52 }}>
          <div style={{ position: "relative" }}>
            {/* Glow */}
            <motion.div
              style={{
                position: "absolute", inset: -20, borderRadius: "50%",
                background: "radial-gradient(circle, rgba(109,40,217,0.3), transparent 70%)",
                filter: "blur(20px)",
              }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Morphing blob */}
            <motion.div
              style={{
                width: 96, height: 96,
                background: "linear-gradient(135deg, #6D28D9 0%, #8B5CF6 50%, #E11D48 100%)",
                display: "flex", alignItems: "center", justifyContent: "center",
                position: "relative", zIndex: 1,
              }}
              animate={{
                borderRadius: [
                  "60% 40% 30% 70% / 60% 30% 70% 40%",
                  "40% 60% 70% 30% / 50% 60% 30% 60%",
                  "50% 30% 60% 40% / 40% 50% 60% 40%",
                  "60% 40% 30% 70% / 60% 30% 70% 40%",
                ],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Step index number */}
              <AnimatePresence mode="wait">
                <motion.span
                  key={stepIndex}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.25 }}
                  style={{
                    fontFamily: "var(--font-display)", fontWeight: 800,
                    fontSize: "1.6rem", color: "white", letterSpacing: "-0.04em",
                  }}
                >
                  {String(stepIndex + 1).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* Headline */}
        <motion.h2
          style={{
            fontFamily: "var(--font-display)", fontWeight: 800,
            fontSize: "clamp(1.5rem, 4vw, 2rem)",
            letterSpacing: "-0.03em", marginBottom: 8,
          }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          Analyzing{" "}
          <span className="gradient-text-violet">{userName}</span>
        </motion.h2>
        <p className="body-sm" style={{ marginBottom: 40 }}>
          Mapping your responses to behavioral patterns
        </p>

        {/* Progress bar */}
        <div style={{ marginBottom: 36 }}>
          <div className="progress-bar-track" style={{ height: 4, marginBottom: 10 }}>
            <motion.div
              className="progress-bar-fill"
              style={{ width: `${progress}%`, transition: "width 0.3s ease" }}
            />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <AnimatePresence mode="wait">
              <motion.span
                key={stepIndex}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
                className="body-sm"
                style={{ textAlign: "left" }}
              >
                {STEPS[stepIndex].label}
              </motion.span>
            </AnimatePresence>
            <span style={{
              fontFamily: "var(--font-display)", fontWeight: 700,
              fontSize: "0.85rem", color: "#8B5CF6",
              minWidth: 36, textAlign: "right",
            }}>
              {Math.round(progress)}%
            </span>
          </div>
        </div>

        {/* Step list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6, textAlign: "left" }}>
          {STEPS.map((s, i) => {
            const isDone = i < stepIndex;
            const isActive = i === stepIndex;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: isDone ? 0.7 : isActive ? 1 : 0.25 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "8px 12px", borderRadius: 8,
                  background: isActive ? "rgba(109,40,217,0.08)" : "transparent",
                }}
              >
                <div style={{
                  width: 18, height: 18, borderRadius: "50%", flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: isDone ? "#6D28D9" : isActive ? "rgba(109,40,217,0.3)" : "rgba(255,255,255,0.08)",
                  border: isActive ? "1px solid rgba(139,92,246,0.5)" : "1px solid transparent",
                  fontSize: "0.6rem",
                }}>
                  {isDone && (
                    <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                      <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  {isActive && (
                    <motion.div
                      style={{ width: 6, height: 6, borderRadius: "50%", background: "#8B5CF6" }}
                      animate={{ scale: [1, 1.4, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    />
                  )}
                </div>
                <span style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.83rem",
                  color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                  fontWeight: isActive ? 500 : 400,
                  letterSpacing: isDone ? "0" : "0",
                  textDecoration: isDone ? "line-through" : "none",
                  textDecorationColor: "rgba(255,255,255,0.2)",
                }}>
                  {s.label}
                </span>
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
