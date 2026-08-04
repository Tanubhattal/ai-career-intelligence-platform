import { useState, useEffect } from 'react';
import Head from 'next/head';
import Navbar from '../components/navbar';
import Sidebar from '../components/sidebar';
import GlassCard from '../components/glass_card';
import GamificationCard from '../components/gamification_card';
import { Trophy, Award, Flame, Users, Star } from 'lucide-react';
import { apiClient } from '../utils/api';

export default function GamificationPage() {
  const [leaderboard, setLeaderboard] = useState([
    { rank: 1, name: "Sarah Connor", level: 8, xp_points: 1250, streak: 14 },
    { rank: 2, name: "Alex Johnson (You)", level: 3, xp_points: 380, streak: 5 },
    { rank: 3, name: "Marcus Vance", level: 3, xp_points: 340, streak: 4 },
    { rank: 4, name: "Elena Rostova", level: 2, xp_points: 220, streak: 3 }
  ]);

  useEffect(() => {
    async function loadLeaderboard() {
      try {
        const res = await apiClient.get('/gamification/leaderboard');
        if (res.data && res.data.length > 0) setLeaderboard(res.data);
      } catch (e) {}
    }
    loadLeaderboard();
  }, []);

  return (
    <>
      <Head>
        <title>Gamification & Leaderboard – MindSeren AI</title>
      </Head>

      <div className="min-h-screen flex flex-col">
        <Navbar />

        <div className="flex flex-1 max-w-7xl w-full mx-auto">
          <Sidebar />

          <main className="flex-1 p-4 lg:p-8 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-100">Gamification & Community Leaderboard</h1>
                <p className="text-xs text-slate-400">Earn XP, level up your mindfulness, and complete daily challenges</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <GlassCard title="Your Achievements & XP" icon={Award} className="lg:col-span-2">
                <GamificationCard />
              </GlassCard>

              {/* Leaderboard */}
              <GlassCard title="Global Zen Leaderboard" icon={Users}>
                <div className="space-y-2">
                  {leaderboard.map((item) => (
                    <div
                      key={item.rank}
                      className={`p-3 rounded-xl border flex items-center justify-between text-xs ${
                        item.rank === 1
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                          : 'bg-slate-900/80 border-slate-800 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <span className="font-extrabold w-5 text-center">{item.rank}</span>
                        <div>
                          <span className="font-semibold block">{item.name}</span>
                          <span className="text-[10px] text-slate-400">Lvl {item.level} • {item.streak}d Streak</span>
                        </div>
                      </div>
                      <span className="font-bold text-teal-300">{item.xp_points} XP</span>
                    </div>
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
