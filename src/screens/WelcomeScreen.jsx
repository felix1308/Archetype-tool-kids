import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Users, Cpu, CheckSquare } from "lucide-react";

const ARCHETYPES = [
  {
    name: "Strategist",
    icon: <Cpu size={18} strokeWidth={1.5} />,
    tagline: "Thinks in systems, builds clarity from chaos",
    accent: "#8B5CF6",
    border: "rgba(139,92,246,0.2)",
  },
  {
    name: "Orchestrator",
    icon: <Users size={18} strokeWidth={1.5} />,
    tagline: "Aligns people, drives collective momentum",
    accent: "#F43F5E",
    border: "rgba(244,63,94,0.2)",
  },
  {
    name: "Builder",
    icon: <TrendingUp size={18} strokeWidth={1.5} />,
    tagline: "Creates systems, scales ideas into reality",
    accent: "#0EA5E9",
    border: "rgba(14,165,233,0.2)",
  },
  {
    name: "Executor",
    icon: <CheckSquare size={18} strokeWidth={1.5} />,
    tagline: "Delivers with precision, finishes what others start",
    accent: "#10B981",
    border: "rgba(16,185,129,0.2)",
  },
];

const stagger = {
  animate: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const item = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function WelcomeScreen({ onStart }) {
  return (
    <div style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "80px 24px 60px", position: "relative", zIndex: 1,
    }}>

      {/* Vertical accent lines */}
      <div className="vert-line" style={{ left: "calc(50% - 340px)" }} />
      <div className="vert-line" style={{ right: "calc(50% - 340px)" }} />

      <motion.div
        variants={stagger}
        initial="initial"
        animate="animate"
        style={{ maxWidth: 680, width: "100%" }}
      >

        {/* Eyebrow */}
        <motion.div variants={item} style={{ display: "flex", justifyContent: "center", marginBottom: 40 }}>
          <div className="category-chip" style={{
            color: "#8B5CF6", borderColor: "rgba(139,92,246,0.3)",
            background: "rgba(109,40,217,0.08)", gap: 10,
          }}>
            <span style={{
              display: "inline-block", width: 6, height: 6, borderRadius: "50%",
              background: "#8B5CF6", boxShadow: "0 0 8px #8B5CF6",
            }} />
            Innacademy — Archetype Assessment
          </div>
        </motion.div>

        {/* Headline */}
        <motion.div variants={item} style={{ textAlign: "center", marginBottom: 24 }}>
          <h1 className="display-xl" style={{ marginBottom: 0 }}>
            Who are you{" "}
            <span
              className="gradient-text-violet"
              style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }}
            >
              built to be
            </span>
            ?
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={item}
          className="body-lg"
          style={{ textAlign: "center", maxWidth: 480, margin: "0 auto 56px", fontSize: "1.05rem" }}
        >
          Answer real-life scenarios and reflection questions to uncover your natural archetype — how you think, lead, create, and operate.
        </motion.p>

        {/* Archetype Grid */}
        <motion.div
          variants={item}
          style={{
            display: "grid", gridTemplateColumns: "repeat(2, 1fr)",
            gap: 12, marginBottom: 40,
          }}
        >
          {ARCHETYPES.map((arch, i) => (
            <motion.div
              key={arch.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              style={{
                padding: "20px 22px", borderRadius: 16,
                background: "rgba(255,255,255,0.03)",
                border: `1px solid ${arch.border}`,
                display: "flex", alignItems: "flex-start", gap: 14,
                cursor: "default",
                transition: "border-color 0.2s",
              }}
            >
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: `${arch.accent}12`, border: `1px solid ${arch.border}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: arch.accent,
              }}>
                {arch.icon}
              </div>
              <div>
                <div style={{
                  fontFamily: "var(--font-display)", fontWeight: 700,
                  fontSize: "0.95rem", color: arch.accent, marginBottom: 4, letterSpacing: "-0.01em",
                }}>
                  {arch.name}
                </div>
                <div className="body-sm" style={{ lineHeight: 1.4 }}>{arch.tagline}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats row */}
        <motion.div
          variants={item}
          style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            gap: 0, marginBottom: 48,
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 16, overflow: "hidden",
          }}
        >
          {[
            { value: "12", label: "Scenarios" },
            { value: "5", label: "Reflections" },
            { value: "~8", label: "Minutes" },
          ].map((stat, i) => (
            <div key={stat.label} style={{ flex: 1, position: "relative" }}>
              {i > 0 && (
                <div style={{
                  position: "absolute", left: 0, top: "20%", bottom: "20%",
                  width: 1, background: "rgba(255,255,255,0.07)",
                }} />
              )}
              <div style={{ padding: "20px 16px", textAlign: "center" }}>
                <div style={{
                  fontFamily: "var(--font-display)", fontWeight: 800,
                  fontSize: "1.7rem", letterSpacing: "-0.03em",
                  color: "var(--text-primary)", lineHeight: 1, marginBottom: 4,
                }}>
                  {stat.value}
                </div>
                <div className="label">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div variants={item} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <motion.button
            className="btn btn-primary"
            onClick={onStart}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            style={{ fontSize: "0.97rem", padding: "16px 48px", gap: 10 }}
          >
            Begin Assessment
            <ArrowRight size={16} strokeWidth={2} />
          </motion.button>
          <p className="body-sm" style={{ textAlign: "center" }}>
            No right or wrong answers — just be honest with yourself
          </p>
        </motion.div>

      </motion.div>
    </div>
  );
}
