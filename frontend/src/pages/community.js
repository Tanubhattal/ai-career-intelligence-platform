import { useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/sidebar';
import GlassCard from '../components/glass_card';
import Button from '../components/ui/Button';
import { Users, Flame, Trophy, Share2, Plus, CheckCircle2, UserPlus, Heart, MessageSquare } from 'lucide-react';
import { useToast } from '../components/ui/Toast';

export default function CommunityPage() {
  const { addToast } = useToast();
  const [friends, setFriends] = useState([
    { id: 1, name: "Sarah Connor", streak: 14, level: 8, status: "Meditated 2h ago" },
    { id: 2, name: "Marcus Vance", streak: 7, level: 4, status: "Completed 4-7-8 Breathing" },
    { id: 3, name: "Elena Rostova", streak: 3, level: 2, status: "Logged Morning Mood 8/10" }
  ]);

  const [feed, setFeed] = useState([
    { id: 1, user: "Sarah Connor", action: "reached a 14-Day Meditation Streak! 🔥", time: "2 hours ago", likes: 12 },
    { id: 2, user: "Marcus Vance", action: "completed '15-Min Ocean Delta Sleep'", time: "4 hours ago", likes: 8 },
    { id: 3, user: "Alex Johnson (You)", action: "unlocked the 'Zen Master' Achievement Badge 🌱", time: "6 hours ago", likes: 15 }
  ]);

  const [searchFriend, setSearchFriend] = useState('');

  const handleAddFriend = (e) => {
    e.preventDefault();
    if (!searchFriend.trim()) return;
    const newFriend = {
      id: Date.now(),
      name: searchFriend,
      streak: 1,
      level: 1,
      status: "Joined MindSeren Community"
    };
    setFriends([...friends, newFriend]);
    setSearchFriend('');
    if (addToast) addToast(`Added ${searchFriend} to your Friends List!`, "success");
  };

  const handleLike = (id) => {
    setFeed(feed.map(f => f.id === id ? { ...f, likes: f.likes + 1 } : f));
  };

  return (
    <>
      <Head>
        <title>Mindful Community – MindSeren AI</title>
      </Head>

      <div className="min-h-screen flex flex-col">
        <Navbar />

        <div className="flex flex-1 max-w-7xl w-full mx-auto">
          <Sidebar />

          <main className="flex-1 p-4 lg:p-8 space-y-6">
            {/* Header */}
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-100">Mindful Community & Friends Feed</h1>
                <p className="text-xs text-slate-400">Share achievements, cheer on friends, and complete group challenges</p>
              </div>
            </div>

            {/* Group Challenge Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-teal-950/80 via-slate-900 to-indigo-950/80 border border-teal-500/40 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5" /> Active Weekly Group Mission
                </span>
                <h3 className="text-base font-extrabold text-slate-100">Team Goal: 50 Total Mindfulness Hours</h3>
                <p className="text-xs text-slate-400">Your group has completed 38 / 50 hours (76% progress).</p>
                <div className="w-64 bg-slate-800 rounded-full h-2 overflow-hidden mt-2 border border-slate-700">
                  <div className="bg-gradient-to-r from-teal-400 to-indigo-500 h-full w-[76%]" />
                </div>
              </div>

              <Button icon={Flame} variant="primary">
                Join Group Challenge
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Activity Feed */}
              <div className="lg:col-span-2 space-y-4">
                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-teal-400" /> Community Activity Feed
                </h3>

                <div className="space-y-3">
                  {feed.map((item) => (
                    <GlassCard key={item.id} className="p-4 flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-bold text-teal-300">{item.user}</span>
                          <span className="text-[10px] text-slate-500">• {item.time}</span>
                        </div>
                        <p className="text-xs text-slate-200">{item.action}</p>
                      </div>

                      <button
                        onClick={() => handleLike(item.id)}
                        className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-rose-400 hover:bg-slate-800 text-xs font-semibold"
                      >
                        <Heart className="w-3.5 h-3.5 fill-current" />
                        <span>{item.likes}</span>
                      </button>
                    </GlassCard>
                  ))}
                </div>
              </div>

              {/* Friends List & Add Friend Form */}
              <div className="space-y-6">
                <GlassCard title="Add Mindful Friends" icon={UserPlus}>
                  <form onSubmit={handleAddFriend} className="space-y-3 text-xs">
                    <input
                      type="text"
                      placeholder="Friend's Name or Email..."
                      value={searchFriend}
                      onChange={(e) => setSearchFriend(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:outline-none focus:border-teal-500"
                    />
                    <Button type="submit" size="sm" icon={Plus} className="w-full">
                      Add Friend
                    </Button>
                  </form>
                </GlassCard>

                <GlassCard title="Friends Circle" icon={Users}>
                  <div className="space-y-2.5 text-xs">
                    {friends.map((f) => (
                      <div key={f.id} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                        <div>
                          <span className="font-semibold text-slate-100 block">{f.name}</span>
                          <span className="text-[10px] text-slate-400">{f.status}</span>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 flex items-center gap-1">
                          <Flame className="w-3 h-3 fill-current" /> {f.streak}d
                        </span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
