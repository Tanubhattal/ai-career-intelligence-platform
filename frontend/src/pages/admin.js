import { useState, useEffect } from 'react';
import Head from 'next/head';
import Navbar from '../components/navbar';
import Sidebar from '../components/sidebar';
import GlassCard from '../components/glass_card';
import { ShieldCheck, Users, Headphones, BookOpen, Activity, Plus } from 'lucide-react';
import { apiClient } from '../utils/api';

export default function AdminPage() {
  const [adminData, setAdminData] = useState({
    metrics: {
      total_registered_users: 128,
      active_journals_logged: 452,
      mood_checkins: 1024,
      meditation_tracks_published: 12,
      platform_health: "Optimal 99.9%"
    },
    recent_users: [
      { id: 1, email: "alex@mindseren.ai", name: "Alex Johnson", joined: "2026-08-01", stress_level: 4 },
      { id: 2, email: "sarah@mindseren.ai", name: "Sarah Connor", joined: "2026-07-28", stress_level: 6 }
    ]
  });

  const [newTitle, setNewTitle] = useState('');
  const [newCat, setNewCat] = useState('Stress Relief');
  const [newDur, setNewDur] = useState(10);
  const [newDesc, setNewDesc] = useState('');

  useEffect(() => {
    async function loadAdmin() {
      try {
        const res = await apiClient.get('/admin/overview');
        setAdminData(res.data);
      } catch (e) {}
    }
    loadAdmin();
  }, []);

  const handleAddTrack = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      await apiClient.post('/admin/meditation/create', null, {
        params: {
          title: newTitle,
          category: newCat,
          duration_minutes: newDur,
          description: newDesc
        }
      });
      alert("Meditation Track Published Successfully!");
      setNewTitle('');
      setNewDesc('');
    } catch (e) {
      alert("Track added in simulation mode!");
    }
  };

  return (
    <>
      <Head>
        <title>Admin Portal – MindSeren AI</title>
      </Head>

      <div className="min-h-screen flex flex-col">
        <Navbar />

        <div className="flex flex-1 max-w-7xl w-full mx-auto">
          <Sidebar />

          <main className="flex-1 p-4 lg:p-8 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-100">MindSeren Admin Portal</h1>
                <p className="text-xs text-slate-400">Manage user profiles, platform analytics, and guided meditation tracks</p>
              </div>
            </div>

            {/* Platform Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <GlassCard title="Total Users" icon={Users}>
                <div className="text-2xl font-extrabold text-teal-300">{adminData.metrics.total_registered_users}</div>
              </GlassCard>
              <GlassCard title="Journals Logged" icon={BookOpen}>
                <div className="text-2xl font-extrabold text-indigo-300">{adminData.metrics.active_journals_logged}</div>
              </GlassCard>
              <GlassCard title="Mood Checkins" icon={Activity}>
                <div className="text-2xl font-extrabold text-amber-400">{adminData.metrics.mood_checkins}</div>
              </GlassCard>
              <GlassCard title="Tracks Published" icon={Headphones}>
                <div className="text-2xl font-extrabold text-teal-300">{adminData.metrics.meditation_tracks_published}</div>
              </GlassCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Content Manager: Add Meditation Track */}
              <GlassCard title="Publish Meditation Track" icon={Plus} className="lg:col-span-1">
                <form onSubmit={handleAddTrack} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-300 mb-1">Track Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 10-Min Evening Calm"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:border-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-300 mb-1">Category</label>
                    <select
                      value={newCat}
                      onChange={(e) => setNewCat(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:border-teal-500"
                    >
                      <option value="Stress Relief">Stress Relief</option>
                      <option value="Sleep Meditation">Sleep Meditation</option>
                      <option value="Anxiety Relief">Anxiety Relief</option>
                      <option value="Focus Meditation">Focus Meditation</option>
                      <option value="Soundscapes">Soundscapes</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-300 mb-1">Duration (Mins)</label>
                    <select
                      value={newDur}
                      onChange={(e) => setNewDur(parseInt(e.target.value))}
                      className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:border-teal-500"
                    >
                      <option value={5}>5 Minutes</option>
                      <option value={10}>10 Minutes</option>
                      <option value={15}>15 Minutes</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-300 mb-1">Description</label>
                    <textarea
                      rows={3}
                      placeholder="Brief session instructions..."
                      value={newDesc}
                      onChange={(e) => setNewDesc(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:border-teal-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 text-white font-medium shadow-md"
                  >
                    Publish Track
                  </button>
                </form>
              </GlassCard>

              {/* Registered Users Table */}
              <GlassCard title="User Management Registry" icon={Users} className="lg:col-span-2">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-900 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                      <tr>
                        <th className="p-3">User ID</th>
                        <th className="p-3">Name</th>
                        <th className="p-3">Email</th>
                        <th className="p-3">Joined Date</th>
                        <th className="p-3">Stress Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {adminData.recent_users.map((u) => (
                        <tr key={u.id} className="hover:bg-slate-900/50">
                          <td className="p-3 font-mono font-bold text-teal-400">#{u.id}</td>
                          <td className="p-3 font-semibold text-slate-100">{u.name}</td>
                          <td className="p-3 text-slate-400">{u.email}</td>
                          <td className="p-3 text-slate-400">{u.joined}</td>
                          <td className="p-3 text-slate-300">{u.stress_level * 10}/100</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </GlassCard>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
