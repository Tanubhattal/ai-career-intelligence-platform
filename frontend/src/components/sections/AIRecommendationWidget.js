import Link from 'next/link';
import { Sparkles, TrendingUp, HeartPulse, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';

export default function AIRecommendationWidget() {
  return (
    <section className="py-12 px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="rounded-3xl p-8 bg-gradient-to-r from-teal-950/80 via-slate-900 to-indigo-950/80 border border-teal-500/30 shadow-2xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Avatar & Confidence */}
          <div className="lg:col-span-4 flex items-center space-x-4 border-b lg:border-b-0 lg:border-r border-slate-800 pb-6 lg:pb-0 lg:pr-6">
            <div className="relative w-16 h-16 rounded-2xl border-2 border-teal-400/50 overflow-hidden shrink-0 shadow-lg shadow-teal-500/20">
              <img src="/images/avatar.jpg" alt="Sereni AI Avatar" className="w-full h-full object-cover" />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-teal-400 border-2 border-slate-950 flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-slate-950" />
              </div>
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <h4 className="text-sm font-bold text-slate-100">Sereni AI Engine</h4>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 font-bold border border-teal-500/30">
                  96.8% Confidence
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">Real-time Emotion Synthesis Model</p>
            </div>
          </div>

          {/* Middle: Recommendation Prompt */}
          <div className="lg:col-span-5 space-y-2">
            <div className="flex items-center space-x-2 text-xs font-semibold text-teal-300">
              <TrendingUp className="w-4 h-4 text-teal-400" />
              <span>Recommended Evening Action</span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed italic bg-slate-950/50 p-4 rounded-2xl border border-slate-800/80">
              "Your current stress score is 22.5/100 (Low Risk). Performing a 10-minute Ocean Delta Meditation before 10:30 PM is predicted to optimize deep sleep quality by 18%."
            </p>
          </div>

          {/* Right: Action Button */}
          <div className="lg:col-span-3 text-right">
            <Link href="/recommendations">
              <Button size="md" icon={ArrowRight}>
                Launch Routine
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
