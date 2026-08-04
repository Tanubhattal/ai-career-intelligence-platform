import { ShieldCheck, Brain, Heart, Sparkles } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <span className="text-xs font-bold text-teal-400 uppercase tracking-widest flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> Clinical & Ethical AI Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Designed for Safety, Built with Empathy
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            MindSeren AI was created to make personalized mental wellness accessible to everyone. Our algorithms process self-reported data and text input strictly to offer mindful exercises, guided breathing, and acoustic soundscapes.
          </p>
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs leading-relaxed space-y-1">
            <span className="font-bold block text-amber-200">Non-Medical Disclaimer & Safety Protocol:</span>
            <p>MindSeren AI is a mental wellness platform and does not diagnose psychiatric disorders or prescribe clinical treatments. If you are experiencing a mental health emergency, please contact 988 or seek immediate professional care.</p>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <GlassCard title="Privacy First" icon={Brain} badge="AES-256">
            <p className="text-xs text-slate-400">All user logs and sentiment matrices are encrypted and stored in compliance with data security standards.</p>
          </GlassCard>
          <GlassCard title="24/7 Availability" icon={Heart} badge="Zero Latency">
            <p className="text-xs text-slate-400">Sereni AI and Web Audio ambient soundscapes operate continuously to assist whenever stress arises.</p>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
