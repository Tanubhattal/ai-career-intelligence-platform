import { useState, useEffect } from 'react';
import Head from 'next/head';
import Navbar from '../components/navbar';
import Sidebar from '../components/sidebar';
import GlassCard from '../components/glass_card';
import BreathingTimer from '../components/breathing_timer';
import { Sparkles, HeartPulse, Moon, Droplets, Smartphone, Sun, Flame, CheckCircle, Headphones } from 'lucide-react';
import { apiClient, mockData } from '../utils/api';

export default function RecommendationsPage() {
  const [rec, setRec] = useState(mockData.recommendations);

  useEffect(() => {
    async function loadPlan() {
      try {
        const res = await apiClient.get('/recommendations/generate');
        setRec(res.data);
      } catch (e) {
        setRec(mockData.recommendations);
      }
    }
    loadPlan();
  }, []);

  return (
    <>
      <Head>
        <title>Personalized Wellness Engine – MindSeren AI</title>
      </Head>

      <div className="min-h-screen flex flex-col">
        <Navbar />

        <div className="flex flex-1 max-w-7xl w-full mx-auto">
          <Sidebar />

          <main className="flex-1 p-4 lg:p-8 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-100">Personalized Wellness Engine</h1>
                <p className="text-xs text-slate-400">Dynamic AI routine adjusted based on your recent stress and sleep patterns</p>
              </div>
            </div>

            {/* Interactive Breathing Module */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <GlassCard title="Dynamic Breathing Exercise" icon={HeartPulse} className="lg:col-span-1">
                <BreathingTimer technique="4-7-8" />
              </GlassCard>

              {/* Personalized Daily Routine */}
              <GlassCard title="Dynamic Daily Routine" icon={Sun} className="lg:col-span-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {rec.daily_routine?.map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center space-x-3 text-xs">
                      <span className="text-xl">{item.icon}</span>
                      <div>
                        <span className="font-bold text-teal-300 block">{item.time}</span>
                        <span className="text-slate-300 leading-snug">{item.activity}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>

            {/* Additional Modules: Sleep, Hydration, Digital Detox */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <GlassCard title="Sleep Improvement Plan" icon={Moon}>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between font-semibold text-slate-200">
                    <span>Target Bedtime:</span>
                    <span className="text-indigo-300">{rec.sleep_improvement_plan?.bedtime_target}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{rec.sleep_improvement_plan?.wind_down_ritual}</p>
                </div>
              </GlassCard>

              <GlassCard title="Hydration Goal" icon={Droplets}>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between font-semibold text-slate-200">
                    <span>Daily Target:</span>
                    <span className="text-cyan-300">{rec.hydration_reminder?.daily_target_liters} Liters</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{rec.hydration_reminder?.smart_tip}</p>
                </div>
              </GlassCard>

              <GlassCard title="Digital Detox Window" icon={Smartphone}>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between font-semibold text-slate-200">
                    <span>Detox Hours:</span>
                    <span className="text-teal-300">{rec.digital_detox_plan?.window}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{rec.digital_detox_plan?.rule}</p>
                </div>
              </GlassCard>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
