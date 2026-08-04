import { useState, useEffect } from 'react';
import Head from 'next/head';
import Navbar from '../components/navbar';
import Sidebar from '../components/sidebar';
import GlassCard from '../components/glass_card';
import MoodChart from '../components/mood_chart';
import GamificationCard from '../components/gamification_card';
import NotificationCenter from '../components/notification_center';
import { Sparkles, HeartPulse, Brain, Moon, Flame, Trophy, TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { apiClient, mockData } from '../utils/api';
import { useAppStore } from '../store/state';

export default function Dashboard() {
  const { user } = useAppStore();
  const [data, setData] = useState(mockData.dashboard);

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await apiClient.get('/dashboard/overview');
        setData(res.data);
      } catch (e) {
        setData(mockData.dashboard);
      }
    }
    loadStats();
  }, []);

  return (
    <>
      <Head>
        <title>Wellness Dashboard – MindSeren AI</title>
      </Head>

      <div className="min-h-screen flex flex-col">
        <Navbar />

        <div className="flex flex-1 max-w-7xl w-full mx-auto">
          <Sidebar />

          <main className="flex-1 p-4 lg:p-8 space-y-6">
            {/* Header Greeting */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 rounded-2xl border border-slate-800">
              <div>
                <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                  Welcome back, {user?.full_name || data.user_name || 'Explorer'} 👋
                </h1>
                <p className="text-xs text-slate-400 mt-1">
                  Your emotional equilibrium score is <span className="text-teal-300 font-semibold">{data.wellness_score}/100</span> today.
                </p>
              </div>

              <Link
                href="/journal"
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 text-white font-medium text-xs shadow-md shadow-teal-500/20 flex items-center gap-2 self-start sm:self-auto"
              >
                <Sparkles className="w-4 h-4" /> Quick AI Journal Check-In
              </Link>
            </div>

            {/* Top Stat Cards Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <GlassCard title="Mood Score" icon={Brain} badge="Optimal">
                <div className="text-2xl font-extrabold text-teal-300">{data.mood_score} / 10</div>
                <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-teal-400" /> {data.weekly_improvement} vs last week
                </p>
              </GlassCard>

              <GlassCard title="Stress Level" icon={HeartPulse} badge="Low Risk">
                <div className="text-2xl font-extrabold text-indigo-300">{data.stress_score} / 100</div>
                <p className="text-[10px] text-slate-400 mt-1">Vagus nerve status steady</p>
              </GlassCard>

              <GlassCard title="Mindfulness Mins" icon={Sparkles}>
                <div className="text-2xl font-extrabold text-teal-300">{data.mindfulness_minutes} Mins</div>
                <p className="text-[10px] text-slate-400 mt-1">Meditation & soundscapes</p>
              </GlassCard>

              <GlassCard title="Streak Counter" icon={Flame}>
                <div className="text-2xl font-extrabold text-amber-400">{data.meditation_streak} Days</div>
                <p className="text-[10px] text-slate-400 mt-1">Consistent check-ins</p>
              </GlassCard>
            </div>

            {/* Main Visual Dashboard Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Mood Chart & AI Insights */}
              <div className="lg:col-span-2 space-y-6">
                <GlassCard title="7-Day Mood & Stress Trends" icon={TrendingUp}>
                  <MoodChart />
                </GlassCard>

                {/* AI Suggestions Engine Feed */}
                <GlassCard title="Dynamic AI Insights & Recommendations" icon={Sparkles}>
                  <div className="space-y-3">
                    {data.ai_suggestions.map((s, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start space-x-3 text-xs">
                        <div className="p-1.5 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <p className="text-slate-300 leading-relaxed">{s}</p>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>

              {/* Sidebar Cards */}
              <div className="space-y-6">
                <GlassCard title="Gamification Progress" icon={Trophy}>
                  <GamificationCard />
                </GlassCard>

                <GlassCard title="Smart Reminders" icon={Sparkles}>
                  <NotificationCenter />
                </GlassCard>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
