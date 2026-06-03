import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, ChevronDown, ChevronUp, TrendingUp, AlertCircle, Briefcase, Users } from "lucide-react";
import { ARCHETYPES, getComboLabel } from "../data/archetypes";
import { rankArchetypes } from "../data/scoring";

function ScoreBar({ archetype, score, maxScore, delay }) {
  const arch = ARCHETYPES[archetype];
  const pct = maxScore > 0 ? (score / maxScore) * 100 : 0;
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4 }}
      style={{ marginBottom: 18 }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 7,
            background: `${arch.accentColor}18`,
            border: `1px solid ${arch.accentColor}30`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: arch.accentColor }} />
          </div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.9rem" }}>
            {arch.name.replace("The ", "")}
          </span>
        </div>
        <span style={{
          fontFamily: "var(--font-display)", fontWeight: 700,
          fontSize: "0.87rem", color: arch.accentColor,
        }}>
          {score}
        </span>
      </div>
      <div className="score-bar-track">
        <motion.div
          className="score-bar-fill"
          style={{ background: arch.gradient }}
          initial={{ width: "0%" }}
          animate={{ width: `${pct}%` }}
          transition={{ delay: delay + 0.2, duration: 1, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}

function Section({ title, icon, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{
      marginBottom: 12, overflow: "hidden",
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 20,
    }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%", display: "flex", alignItems: "center",
          justifyContent: "space-between", padding: "22px 26px",
          background: "transparent", border: "none", cursor: "pointer",
          color: "var(--text-primary)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ color: "var(--text-muted)" }}>{icon}</span>
          <span style={{
            fontFamily: "var(--font-display)", fontWeight: 700,
            fontSize: "0.95rem", letterSpacing: "-0.01em",
          }}>
            {title}
          </span>
        </div>
        {open
          ? <ChevronUp size={15} color="var(--text-muted)" />
          : <ChevronDown size={15} color="var(--text-muted)" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
            style={{ overflow: "hidden" }}
          >
            <div style={{ padding: "0 26px 26px" }}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ResultsScreen({ userName, scores, onRestart }) {
  const ranked = rankArchetypes(scores);
  const primary = ranked[0];
  const secondary = ranked[1];
  const primaryArch = ARCHETYPES[primary.archetype];
  const secondaryArch = ARCHETYPES[secondary.archetype];
  const maxScore = primary.score;
  const combo = getComboLabel(primary.archetype, secondary.archetype);

  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{
      minHeight: "100vh", padding: "72px 24px 80px",
      position: "relative", zIndex: 1,
    }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ display: "flex", justifyContent: "center", marginBottom: 36 }}
        >
          <div className="category-chip" style={{
            color: "#8B5CF6", borderColor: "rgba(139,92,246,0.3)",
            background: "rgba(109,40,217,0.08)", gap: 10,
          }}>
            <span style={{
              display: "inline-block", width: 5, height: 5, borderRadius: "50%",
              background: "#8B5CF6", boxShadow: "0 0 8px #8B5CF6",
            }} />
            Results for {userName}
          </div>
        </motion.div>

        {/* Primary Archetype Hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="result-hero"
          style={{
            marginBottom: 16,
            background: primaryArch.gradient,
          }}
        >
          {/* Dark overlay for readability */}
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)" }} />

          {/* Grid pattern overlay */}
          <div style={{
            position: "absolute", inset: 0, opacity: 0.04,
            backgroundImage: "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }} />

          {/* Glowing orb */}
          <motion.div
            style={{
              position: "absolute", width: 400, height: 400, borderRadius: "50%",
              background: "rgba(255,255,255,0.06)", right: -80, top: -80, filter: "blur(60px)",
            }}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 5, repeat: Infinity }}
          />

          <div style={{ position: "relative", zIndex: 1, padding: "52px 44px", textAlign: "center" }}>

            {/* Archetype identifier */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              style={{
                display: "inline-block", marginBottom: 20,
                padding: "6px 18px", borderRadius: 100,
                background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)",
                fontSize: "0.72rem", fontFamily: "var(--font-body)", fontWeight: 600,
                letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)",
              }}
            >
              Your Primary Archetype
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: "var(--font-display)", fontWeight: 800,
                fontSize: "clamp(2.5rem, 7vw, 4.5rem)", color: "white",
                letterSpacing: "-0.04em", lineHeight: 1, marginBottom: 16,
              }}
            >
              {primaryArch.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              style={{
                fontFamily: "var(--font-serif)", fontStyle: "italic",
                fontSize: "clamp(1rem, 2vw, 1.25rem)",
                color: "rgba(255,255,255,0.75)", marginBottom: 28, lineHeight: 1.4,
              }}
            >
              "{primaryArch.tagline}"
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              style={{
                fontFamily: "var(--font-body)", fontSize: "0.97rem",
                color: "rgba(255,255,255,0.75)", maxWidth: 500, margin: "0 auto 32px",
                lineHeight: 1.7,
              }}
            >
              {primaryArch.coreIdea}
            </motion.p>

            {/* Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}
            >
              <div style={{
                padding: "7px 16px", borderRadius: 100,
                background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)",
                fontSize: "0.82rem", fontFamily: "var(--font-body)", fontWeight: 600, color: "white",
              }}>
                {primaryArch.badge}
              </div>
              {combo && (
                <div style={{
                  padding: "7px 16px", borderRadius: 100,
                  background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)",
                  fontSize: "0.82rem", fontFamily: "var(--font-body)", fontWeight: 600, color: "white",
                }}>
                  {combo} · {secondaryArch.name.replace("The ", "")}
                </div>
              )}
              <div style={{
                padding: "7px 16px", borderRadius: 100,
                background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)",
                fontSize: "0.82rem", fontFamily: "var(--font-body)", fontWeight: 600, color: "white",
              }}>
                {primary.score} pts
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Secondary Archetype */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          style={{
            padding: "22px 26px", marginBottom: 16,
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 20,
            display: "flex", alignItems: "center", gap: 18,
          }}
        >
          <div style={{
            width: 48, height: 48, borderRadius: 14, flexShrink: 0,
            background: secondaryArch.gradient,
            boxShadow: `0 8px 24px ${secondaryArch.accentColor}30`,
          }} />
          <div style={{ flex: 1 }}>
            <p className="label" style={{ marginBottom: 4 }}>Secondary Archetype</p>
            <div style={{
              fontFamily: "var(--font-display)", fontWeight: 700,
              fontSize: "1rem", marginBottom: 4, letterSpacing: "-0.01em",
            }}>
              {secondaryArch.name}
            </div>
            <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
              {primaryArch.combo?.[secondary.archetype] || `${primaryArch.name.replace("The ", "")} + ${secondaryArch.name.replace("The ", "")}`}
            </div>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <div style={{
              fontFamily: "var(--font-display)", fontWeight: 800,
              fontSize: "1.4rem", color: secondaryArch.accentColor,
              letterSpacing: "-0.03em", lineHeight: 1,
            }}>
              {secondary.score}
            </div>
            <div className="label">pts</div>
          </div>
        </motion.div>

        {/* Score Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          style={{
            padding: "26px", marginBottom: 16,
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 20,
          }}
        >
          <div style={{
            display: "flex", alignItems: "center", gap: 8, marginBottom: 22,
          }}>
            <TrendingUp size={16} strokeWidth={1.5} color="var(--text-muted)" />
            <span style={{
              fontFamily: "var(--font-display)", fontWeight: 700,
              fontSize: "0.95rem", letterSpacing: "-0.01em",
            }}>
              Score Breakdown
            </span>
          </div>
          {ranked.map((r, i) => (
            <ScoreBar key={r.archetype} archetype={r.archetype} score={r.score} maxScore={maxScore} delay={0.1 * i} />
          ))}
        </motion.div>

        {/* Superpowers */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Section title="Your Superpowers" icon={<TrendingUp size={16} strokeWidth={1.5} />}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
              {primaryArch.strengths.map((s, i) => (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06 }}
                  className="tag-pill"
                  style={{
                    borderColor: `${primaryArch.accentColor}35`,
                    color: primaryArch.accentColor,
                  }}
                >
                  {s}
                </motion.div>
              ))}
            </div>
            <div className="section-divider" />
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: 14 }}>
              <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>Core Drive:</strong>{" "}
              {primaryArch.drive}
            </p>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
              <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>Key Question:</strong>{" "}
              <span style={{ fontStyle: "italic" }}>"{primaryArch.keyQuestion}"</span>
            </p>
          </Section>
        </motion.div>

        {/* Growth Areas */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}>
          <Section title="Growth Areas" icon={<AlertCircle size={16} strokeWidth={1.5} />} defaultOpen={false}>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: 16, lineHeight: 1.55 }}>
              Every archetype has areas to grow into. These aren't weaknesses — they're your next level.
            </p>
            {primaryArch.watchout.map((w, i) => (
              <motion.div
                key={w}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                style={{
                  display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 12,
                  padding: "14px 16px", borderRadius: 12,
                  background: "rgba(217,119,6,0.06)", border: "1px solid rgba(217,119,6,0.15)",
                }}
              >
                <div style={{
                  width: 4, height: "100%", minHeight: 20, borderRadius: 2,
                  background: "#D97706", flexShrink: 0, marginTop: 2,
                  alignSelf: "stretch",
                }} />
                <span style={{
                  fontFamily: "var(--font-body)", fontSize: "0.88rem",
                  color: "rgba(252,211,77,0.8)", lineHeight: 1.55,
                }}>
                  {w}
                </span>
              </motion.div>
            ))}
          </Section>
        </motion.div>

        {/* Career Paths */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <Section title="Career Paths That Fit You" icon={<Briefcase size={16} strokeWidth={1.5} />} defaultOpen={false}>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: 18, lineHeight: 1.55 }}>
              Based on your archetype combination, these roles naturally align with how you think and operate:
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
              {primaryArch.careers.map((c, i) => (
                <motion.div
                  key={c}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="career-badge"
                  style={{ borderColor: `${primaryArch.accentColor}25` }}
                >
                  {c}
                </motion.div>
              ))}
            </div>
            <div className="section-divider" style={{ margin: "16px 0" }} />
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: 12, lineHeight: 1.55 }}>
              With your{" "}
              <strong style={{ color: secondaryArch.accentColor }}>{secondaryArch.name}</strong>{" "}
              secondary archetype, you also connect well with:
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {secondaryArch.careers.map((c, i) => (
                <motion.div
                  key={c}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.05 }}
                  className="career-badge"
                  style={{ borderColor: `${secondaryArch.accentColor}25`, color: "var(--text-secondary)" }}
                >
                  {c}
                </motion.div>
              ))}
            </div>
          </Section>
        </motion.div>

        {/* All Archetypes — Team View */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          style={{
            padding: "26px", marginBottom: 16,
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
            <Users size={16} strokeWidth={1.5} color="var(--text-muted)" />
            <span style={{
              fontFamily: "var(--font-display)", fontWeight: 700,
              fontSize: "0.95rem", letterSpacing: "-0.01em",
            }}>
              Archetypes in a Team
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
            {Object.values(ARCHETYPES).map((arch) => {
              const isMe = arch.id === primary.archetype;
              return (
                <div
                  key={arch.id}
                  style={{
                    padding: "16px 18px", borderRadius: 14,
                    background: isMe ? `${arch.accentColor}0f` : "rgba(255,255,255,0.025)",
                    border: `1px solid ${isMe ? `${arch.accentColor}40` : "rgba(255,255,255,0.06)"}`,
                    opacity: isMe ? 1 : 0.55,
                    transition: "all 0.2s",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <div style={{
                      width: 8, height: 8, borderRadius: "50%",
                      background: arch.accentColor,
                      boxShadow: isMe ? `0 0 8px ${arch.accentColor}` : "none",
                    }} />
                    <span style={{
                      fontFamily: "var(--font-display)", fontWeight: 700,
                      fontSize: "0.88rem",
                      color: isMe ? arch.accentColor : "var(--text-primary)",
                      letterSpacing: "-0.01em",
                    }}>
                      {arch.name.replace("The ", "")}
                    </span>
                    {isMe && (
                      <span style={{
                        fontSize: "0.68rem", padding: "2px 8px", borderRadius: 100,
                        background: `${arch.accentColor}20`, color: arch.accentColor,
                        fontWeight: 700, fontFamily: "var(--font-body)", letterSpacing: "0.06em",
                      }}>
                        YOU
                      </span>
                    )}
                  </div>
                  <div style={{
                    fontSize: "0.78rem", color: "var(--text-muted)",
                    fontFamily: "var(--font-body)", lineHeight: 1.45,
                  }}>
                    {arch.teamRole}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          style={{ display: "flex", justifyContent: "center", paddingTop: 8 }}
        >
          <motion.button
            className="btn btn-primary"
            onClick={onRestart}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{ gap: 9 }}
          >
            <RotateCcw size={14} strokeWidth={2} /> Take it Again
          </motion.button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
          className="body-sm"
          style={{ textAlign: "center", marginTop: 28 }}
        >
          Innacademy Archetype Assessment · For students aged 11–18
        </motion.p>

      </div>
    </div>
  );
}
