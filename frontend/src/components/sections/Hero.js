import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Play, Heart, Activity, Headphones, Smile, CheckCircle, X } from 'lucide-react';
import Button from '../ui/Button';

export default function Hero() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  return (
    <section className="relative pt-12 pb-20 px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Info */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-600 dark:text-teal-300 text-xs font-semibold shadow-md shadow-teal-500/10"
          >
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span>✨ Next Generation AI Mental Wellness Platform</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]"
          >
            Elevate Your Emotional Well-Being with{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 via-indigo-400 to-violet-500">
              Personalized AI Intelligence
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal max-w-2xl"
          >
            MindSeren AI integrates Sentiment NLP, Machine Learning stress prediction, guided ambient soundscapes, and empathetic conversational AI to dynamically optimize your daily routine.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <Link href="/onboarding">
              <Button size="lg" icon={ArrowRight}>
                Get Started Free
              </Button>
            </Link>

            <Button
              variant="secondary"
              size="lg"
              icon={Play}
              onClick={() => setIsVideoModalOpen(true)}
              ariaLabel="Watch Demo Video"
            >
              Watch Demo
            </Button>
          </motion.div>

          {/* Stats Bar */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-4 text-left">
            <div>
              <span className="text-xl font-extrabold text-teal-500 dark:text-teal-300">98.4%</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Sentiment Accuracy</p>
            </div>
            <div>
              <span className="text-xl font-extrabold text-indigo-500 dark:text-indigo-300">50K+</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Mindfulness Hours</p>
            </div>
            <div>
              <span className="text-xl font-extrabold text-violet-500 dark:text-violet-300">24/7</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Sereni AI Support</p>
            </div>
          </div>
        </div>

        {/* Right Side Floating 3D AI Cards */}
        <div className="lg:col-span-5 relative">
          <div className="relative w-full h-[420px] rounded-3xl glass-panel border border-teal-500/30 p-4 overflow-hidden shadow-2xl flex flex-col justify-between">
            <img src="/images/hero.jpg" alt="MindSeren Preview" className="absolute inset-0 w-full h-full object-cover filter brightness-75 contrast-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

            {/* Floating Card 1: Mood Score */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="relative z-10 glass-card p-3.5 rounded-2xl border border-teal-400/40 shadow-xl max-w-xs space-y-1"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-teal-300 flex items-center gap-1.5">
                  <Smile className="w-4 h-4 text-teal-400" /> Daily Mood Score
                </span>
                <span className="font-bold text-teal-300">8.8 / 10</span>
              </div>
              <p className="text-[10px] text-slate-300">Optimal equilibrium score detected by NLP</p>
            </motion.div>

            {/* Floating Card 2: Stress Level */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 0.5 }}
              className="relative z-10 glass-card p-3.5 rounded-2xl border border-indigo-400/40 shadow-xl max-w-xs self-end space-y-1"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-indigo-300 flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-indigo-400" /> Stress Index
                </span>
                <span className="font-bold text-indigo-300">22.5 (Low)</span>
              </div>
              <p className="text-[10px] text-slate-300">Vagus nerve status steady after 4-7-8 breathing</p>
            </motion.div>

            {/* Floating Card 3: Meditation Progress */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut', delay: 1 }}
              className="relative z-10 glass-card p-3.5 rounded-2xl border border-teal-400/40 shadow-xl max-w-xs space-y-1"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-teal-300 flex items-center gap-1.5">
                  <Headphones className="w-4 h-4 text-teal-400" /> Ocean Soundscape
                </span>
                <span className="font-bold text-teal-300">10 Mins Completed</span>
              </div>
              <p className="text-[10px] text-slate-300">+100 XP gained towards Level 4 Zen Explorer</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Demo Video Modal */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsVideoModalOpen(false)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative z-10 max-w-3xl w-full glass-panel rounded-3xl p-6 border border-teal-500/30 text-center space-y-4"
            >
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-teal-400" /> MindSeren AI Product Demonstration
                </h3>
                <button onClick={() => setIsVideoModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-900 flex items-center justify-center border border-slate-800">
                <div className="text-center space-y-2 p-6">
                  <Play className="w-12 h-12 text-teal-400 mx-auto animate-bounce" />
                  <h4 className="text-sm font-bold text-slate-100">MindSeren AI Walkthrough Video</h4>
                  <p className="text-xs text-slate-400">Showing AI Mood Detection, Guided Soundscapes & Sereni AI Therapist</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
