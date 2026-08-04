import { useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/navbar';
import Sidebar from '../components/sidebar';
import GlassCard from '../components/glass_card';
import JournalEditor from '../components/journal_editor';
import { BookOpen, Sparkles, Tag, Calendar, CheckCircle2, Clock } from 'lucide-react';

export default function JournalPage() {
  const [entries, setEntries] = useState([
    {
      id: 1,
      title: "Morning Reflections & Ocean Breathing",
      content: "Started the day with a 10-minute ocean binaural meditation. I felt my mind slow down and tension in my shoulders dissolve.",
      dominant_emotion: "Calm",
      keywords: ["Meditation", "Breathing", "Ocean", "Calm"],
      created_at: "Today, 08:30 AM",
      sentiment_score: 0.82,
      positive_habits: ["Mindfulness Practice", "Morning Routine"]
    }
  ]);

  const handleJournalSaved = (newEntry) => {
    setEntries((prev) => [newEntry, ...prev]);
  };

  return (
    <>
      <Head>
        <title>AI Journal – MindSeren AI</title>
      </Head>

      <div className="min-h-screen flex flex-col">
        <Navbar />

        <div className="flex flex-1 max-w-7xl w-full mx-auto">
          <Sidebar />

          <main className="flex-1 p-4 lg:p-8 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-100">AI Journal & Pattern Detection</h1>
                <p className="text-xs text-slate-400">Extract emotional insights, positive habits, and cognitive patterns</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Journal Editor */}
              <GlassCard title="New Journal Entry" icon={Sparkles} className="lg:col-span-2">
                <JournalEditor onSaved={handleJournalSaved} />
              </GlassCard>

              {/* Saved Journal History */}
              <div className="space-y-4">
                <h3 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-teal-400" /> Recent Reflections
                </h3>
                {entries.map((entry) => (
                  <GlassCard key={entry.id} className="p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-100">{entry.title}</h4>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 font-semibold border border-teal-500/30">
                        {entry.dominant_emotion}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">{entry.content}</p>
                    <div className="flex flex-wrap gap-1 pt-2">
                      {entry.keywords?.map((k, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded-lg bg-slate-900 text-slate-400 border border-slate-800">
                          #{k}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
