import { useState, useEffect } from 'react';
import Head from 'next/head';
import Navbar from '../components/navbar';
import Sidebar from '../components/sidebar';
import GlassCard from '../components/glass_card';
import AudioPlayer from '../components/audio_player';
import { Headphones, Sparkles, Filter, CheckCircle2 } from 'lucide-react';
import { apiClient } from '../utils/api';

const CATEGORIES = ["All", "Stress Relief", "Sleep Meditation", "Anxiety Relief", "Focus Meditation", "Soundscapes"];

export default function MeditationPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [tracks, setTracks] = useState([]);

  useEffect(() => {
    async function loadTracks() {
      try {
        const res = await apiClient.get(`/meditation/tracks?category=${selectedCategory}`);
        setTracks(res.data);
      } catch (e) {
        // Mock Tracks for instant preview
        setTracks([
          { id: 1, title: "5-Minute Stress Release Breathing", category: "Stress Relief", duration_minutes: 5, ambient_type: "Rain" },
          { id: 2, title: "10-Minute Deep Delta Sleep Wave", category: "Sleep Meditation", duration_minutes: 10, ambient_type: "Ocean" },
          { id: 3, title: "15-Minute Overthinking & Anxiety Calm", category: "Anxiety Relief", duration_minutes: 15, ambient_type: "Forest" },
          { id: 4, title: "10-Minute Deep Focus & Mental Clarity", category: "Focus Meditation", duration_minutes: 10, ambient_type: "Binaural" },
          { id: 5, title: "Forest Rain Soundscape", category: "Soundscapes", duration_minutes: 15, ambient_type: "Rain" }
        ]);
      }
    }
    loadTracks();
  }, [selectedCategory]);

  return (
    <>
      <Head>
        <title>Guided Meditation – MindSeren AI</title>
      </Head>

      <div className="min-h-screen flex flex-col">
        <Navbar />

        <div className="flex flex-1 max-w-7xl w-full mx-auto">
          <Sidebar />

          <main className="flex-1 p-4 lg:p-8 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
                <Headphones className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-100">Guided Meditation & Soundscapes</h1>
                <p className="text-xs text-slate-400">Curated 5, 10, and 15-minute tracks with Web Audio ambient synth</p>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-teal-500 to-indigo-600 text-white shadow-md shadow-teal-500/20'
                      : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Track List */}
            <div className="space-y-4">
              {tracks.map((track) => (
                <AudioPlayer key={track.id} track={track} />
              ))}
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
