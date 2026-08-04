import { Brain, Sparkles, Heart, Activity, ShieldCheck, Headphones, Bell, MessageCircle, Moon, Sun, User, Calendar, Mic, Volume2, Smile, CloudRain, Wind, Flower2, CheckCircle, ArrowRight, Settings } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export default function FeaturesGrid() {
  const FEATURES = [
    {
      icon: Brain,
      title: "AI Mood & Sentiment Engine",
      desc: "NLP multi-modal emotion analysis, stress score calculation, non-medical burnout risk, and confidence score metrics.",
      badge: "NLP AI"
    },
    {
      icon: Headphones,
      title: "Guided Ambient Soundscapes",
      desc: "Web Audio API sound synth for Forest Rain, Ocean Waves, and Binaural Theta Beats with custom duration tracks.",
      badge: "Audio Synth"
    },
    {
      icon: MessageCircle,
      title: "Sereni AI Therapist Companion",
      desc: "24/7 empathetic conversational AI with emotional memory, 4-7-8 breathing triggers, and crisis helpline protocols.",
      badge: "Generative AI"
    },
    {
      icon: Calendar,
      title: "Monthly Mood Heatmap",
      desc: "Visual calendar heatmap tracking emotional equilibrium, stress spikes, and sleep hygiene history.",
      badge: "Analytics"
    },
    {
      icon: Flower2,
      title: "4-7-8 & Box Breathing",
      desc: "Animated glowing breathing ring for parasympathetic nervous system reset and immediate grounding.",
      badge: "Mindfulness"
    },
    {
      icon: ShieldCheck,
      title: "Clinical Safety Guardrails",
      desc: "Non-medical diagnosis disclaimers and automated 24/7 emergency helpline referrals for high distress flags.",
      badge: "Security"
    }
  ];

  return (
    <section id="features" className="py-16 px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Comprehensive AI Wellness Infrastructure
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Engineered with advanced Machine Learning, NLP emotion classification, and browser sound synthesis.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURES.map((feature, idx) => (
          <GlassCard
            key={idx}
            title={feature.title}
            icon={feature.icon}
            badge={feature.badge}
            className="h-full flex flex-col justify-between"
          >
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
              {feature.desc}
            </p>

            <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between text-xs font-semibold text-teal-600 dark:text-teal-400 group cursor-pointer">
              <span>Explore Module</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
