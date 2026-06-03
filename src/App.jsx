import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./index.css";

import WelcomeScreen from "./screens/WelcomeScreen";
import OnboardingScreen from "./screens/OnboardingScreen";
import QuestionScreen from "./screens/QuestionScreen";
import ReflectionScreen from "./screens/ReflectionScreen";
import LoadingScreen from "./screens/LoadingScreen";
import ResultsScreen from "./screens/ResultsScreen";

import { computeScores, scoreReflectionByKeywords, aggregateReflectionScores } from "./data/scoring";

const STAGES = ["welcome", "onboarding", "questions", "reflection", "loading", "results"];

function NavBar({ stage, userName }) {
  const showUser = ["questions", "reflection"].includes(stage);
  return (
    <nav className="app-nav">
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 28, height: 28, borderRadius: 8,
          background: "linear-gradient(135deg, #6D28D9, #E11D48)",
          flexShrink: 0,
        }} />
        <span style={{
          fontFamily: "var(--font-display)", fontWeight: 700,
          fontSize: "0.9rem", letterSpacing: "-0.01em",
        }}>
          Innacademy
        </span>
      </div>
      {showUser && userName && (
        <div style={{
          fontSize: "0.8rem", fontFamily: "var(--font-body)",
          color: "var(--text-muted)", letterSpacing: "0.01em",
        }}>
          {userName}
        </div>
      )}
    </nav>
  );
}

export default function App() {
  const [stage, setStage] = useState("welcome");
  const [userData, setUserData] = useState({});
  const [mcqAnswers, setMcqAnswers] = useState([]);
  const [finalScores, setFinalScores] = useState(null);

  const handleStart = () => setStage("onboarding");

  const handleOnboardingComplete = (data) => {
    setUserData(data);
    setStage("questions");
  };

  const handleQuestionsComplete = (answers) => {
    setMcqAnswers(answers);
    setStage("reflection");
  };

  const handleReflectionComplete = (reflectionAnswers) => {
    // Score reflections client-side
    const perQ = Object.values(reflectionAnswers).map((text) =>
      scoreReflectionByKeywords(text || "")
    );
    const reflectionScores = aggregateReflectionScores(perQ);
    const scores = computeScores(mcqAnswers, reflectionScores);
    setFinalScores(scores);
    setStage("loading");
  };

  const handleLoadingDone = () => setStage("results");

  const handleRestart = () => {
    setStage("welcome");
    setUserData({});
    setMcqAnswers([]);
    setFinalScores(null);
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      {/* Ambient background */}
      <div className="ambient-bg">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      {/* Grid overlay */}
      <div className="grid-overlay" />

      {/* Scan line */}
      <div className="scan-line" />

      {/* Noise */}
      <div className="noise-overlay" />

      {/* Nav */}
      <NavBar stage={stage} userName={userData.name} />

      {/* Screens */}
      <AnimatePresence mode="wait">
        {stage === "welcome" && (
          <motion.div key="welcome" {...pageVariants} transition={{ duration: 0.4 }}>
            <WelcomeScreen onStart={handleStart} />
          </motion.div>
        )}

        {stage === "onboarding" && (
          <motion.div key="onboarding" {...pageVariants} transition={{ duration: 0.4 }}>
            <OnboardingScreen onComplete={handleOnboardingComplete} />
          </motion.div>
        )}

        {stage === "questions" && (
          <motion.div key="questions" {...pageVariants} transition={{ duration: 0.4 }}>
            <QuestionScreen userName={userData.name} onComplete={handleQuestionsComplete} />
          </motion.div>
        )}

        {stage === "reflection" && (
          <motion.div key="reflection" {...pageVariants} transition={{ duration: 0.4 }}>
            <ReflectionScreen userName={userData.name} onComplete={handleReflectionComplete} />
          </motion.div>
        )}

        {stage === "loading" && (
          <motion.div key="loading" {...pageVariants} transition={{ duration: 0.4 }}>
            <LoadingScreen userName={userData.name} onDone={handleLoadingDone} />
          </motion.div>
        )}

        {stage === "results" && finalScores && (
          <motion.div key="results" {...pageVariants} transition={{ duration: 0.4 }}>
            <ResultsScreen
              userName={userData.name}
              scores={finalScores}
              onRestart={handleRestart}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
