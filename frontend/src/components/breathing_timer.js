import { useState, useEffect } from 'react';
import { Play, RotateCcw, HeartPulse } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BreathingTimer({ technique = "4-7-8" }) {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState("Ready"); // Inhale, Hold, Exhale
  const [timer, setTimer] = useState(4);
  const [cycle, setCycle] = useState(1);

  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            if (technique === "4-7-8") {
              if (phase === "Inhale" || phase === "Ready") {
                setPhase("Hold");
                return 7;
              } else if (phase === "Hold") {
                setPhase("Exhale");
                return 8;
              } else {
                setPhase("Inhale");
                setCycle((c) => c + 1);
                return 4;
              }
            } else {
              // Box Breathing (4-4-4-4)
              if (phase === "Inhale" || phase === "Ready") {
                setPhase("Hold");
                return 4;
              } else if (phase === "Hold") {
                setPhase("Exhale");
                return 4;
              } else {
                setPhase("Inhale");
                setCycle((c) => c + 1);
                return 4;
              }
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, phase, technique]);

  const handleStart = () => {
    setIsActive(true);
    setPhase("Inhale");
    setTimer(4);
  };

  const handleReset = () => {
    setIsActive(false);
    setPhase("Ready");
    setTimer(4);
    setCycle(1);
  };

  // Ring scale computation for animation
  const ringScale = phase === "Inhale" ? 1.35 : phase === "Hold" ? 1.35 : 0.85;

  return (
    <div className="flex flex-col items-center justify-center p-6 text-center">
      <div className="relative w-48 h-48 flex items-center justify-center mb-6">
        {/* Animated Expanding Breathing Circle */}
        <motion.div
          animate={{ scale: ringScale }}
          transition={{ duration: timer, ease: "easeInOut" }}
          className={`absolute inset-0 rounded-full border-2 ${
            phase === "Inhale"
              ? "border-teal-400 bg-teal-500/10 shadow-lg shadow-teal-500/20"
              : phase === "Hold"
              ? "border-indigo-400 bg-indigo-500/10 shadow-lg shadow-indigo-500/20"
              : "border-slate-600 bg-slate-800/20"
          }`}
        />
        <div className="z-10 flex flex-col items-center">
          <span className="text-3xl font-bold font-mono text-teal-200">{timer}s</span>
          <span className="text-xs font-semibold text-slate-300 tracking-wider uppercase mt-1">{phase}</span>
          <span className="text-[10px] text-slate-400 mt-1">Cycle #{cycle}</span>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        {!isActive ? (
          <button
            onClick={handleStart}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 hover:scale-105 transition-transform text-white font-medium text-xs shadow-md shadow-teal-500/20 flex items-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> Start Breathing
          </button>
        ) : (
          <button
            onClick={handleReset}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-xs border border-slate-700 flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        )}
      </div>
    </div>
  );
}
