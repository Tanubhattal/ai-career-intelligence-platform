import { useState, useEffect } from 'react';
import Head from 'next/head';
import Navbar from '../components/navbar';
import Sidebar from '../components/sidebar';
import GlassCard from '../components/glass_card';
import MoodChart from '../components/mood_chart';
import { BarChart3, Download, FileText, Sparkles, TrendingUp } from 'lucide-react';
import { apiClient } from '../utils/api';

export default function AnalyticsPage() {
  const [report, setReport] = useState({
    user: "Alex Johnson",
    period: "Weekly Wellness Report",
    metrics: {
      total_checkins: 14,
      average_mood_score: 8.2,
      average_stress_score: 24.5,
      mindfulness_minutes: 65,
      streak_days: 5
    },
    top_emotions: ["Calm", "Focused", "Inspired"],
    ai_insights: [
      "Average mood score improved by 14% this week.",
      "Stress levels consistently remained below 30/100 threshold.",
      "10-minute evening soundscape sessions correlated with 1.2h longer deep sleep."
    ]
  });

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MindSeren_Wellness_Report_${Date.now()}.json`;
    a.click();
  };

  return (
    <>
      <Head>
        <title>Wellness Analytics & Reports – MindSeren AI</title>
      </Head>

      <div className="min-h-screen flex flex-col">
        <Navbar />

        <div className="flex flex-1 max-w-7xl w-full mx-auto">
          <Sidebar />

          <main className="flex-1 p-4 lg:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-100">Wellness Analytics & Reports</h1>
                  <p className="text-xs text-slate-400">Comprehensive statistical analysis of your emotional progress</p>
                </div>
              </div>

              <button
                onClick={handleExportJSON}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 text-white font-medium text-xs shadow-md shadow-teal-500/20 flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Download Report (JSON / PDF)
              </button>
            </div>

            {/* Metrics Breakdown Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <GlassCard title="Avg Mood Score">
                <div className="text-2xl font-extrabold text-teal-300">{report.metrics.average_mood_score} / 10</div>
              </GlassCard>
              <GlassCard title="Avg Stress Score">
                <div className="text-2xl font-extrabold text-indigo-300">{report.metrics.average_stress_score} / 100</div>
              </GlassCard>
              <GlassCard title="Mindfulness Mins">
                <div className="text-2xl font-extrabold text-teal-300">{report.metrics.mindfulness_minutes} Mins</div>
              </GlassCard>
              <GlassCard title="Current Streak">
                <div className="text-2xl font-extrabold text-amber-400">{report.metrics.streak_days} Days</div>
              </GlassCard>
            </div>

            {/* Mood Chart */}
            <GlassCard title="Weekly Mood & Stress Progression" icon={TrendingUp}>
              <MoodChart />
            </GlassCard>

            {/* AI Insights & Top Emotions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassCard title="AI Synthesized Insights" icon={Sparkles}>
                <ul className="space-y-2 text-xs text-slate-300">
                  {report.ai_insights.map((insight, idx) => (
                    <li key={idx} className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400" /> {insight}
                    </li>
                  ))}
                </ul>
              </GlassCard>

              <GlassCard title="Dominant Emotional States" icon={FileText}>
                <div className="flex flex-wrap gap-2 pt-2">
                  {report.top_emotions.map((em, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-xl bg-indigo-500/20 text-indigo-300 font-semibold text-xs border border-indigo-500/30">
                      {em}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
