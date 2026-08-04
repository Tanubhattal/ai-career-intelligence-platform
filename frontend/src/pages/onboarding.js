import { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { Sparkles, CheckCircle2, ArrowRight, UserCheck, Moon, Activity, Target } from 'lucide-react';
import { apiClient } from '../utils/api';
import { useAppStore } from '../store/state';

export default function OnboardingPage() {
  const router = useRouter();
  const { setUser } = useAppStore();
  
  const [formData, setFormData] = useState({
    age: 26,
    gender: 'Non-binary',
    occupation: 'Software Engineer / Designer',
    sleep_hours: 7.5,
    stress_level: 6,
    working_hours: 8.0,
    exercise_frequency: 'Moderate',
    lifestyle: 'Fast-paced',
    mental_health_goals: ['Reduce Anxiety', 'Improve Sleep', 'Enhance Focus'],
    preferred_meditation_time: 'Evening',
    preferred_relaxation_activities: ['Ocean Soundscapes', 'Box Breathing', 'Nature Walks']
  });

  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await apiClient.put('/users/profile', formData);
      setUser(res.data);
      router.push('/dashboard');
    } catch (err) {
      setUser((prev) => ({ ...(prev || {}), ...formData }));
      router.push('/dashboard');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Head>
        <title>Onboarding Profile – MindSeren AI</title>
      </Head>

      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-2xl glass-panel p-8 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-indigo-600 flex items-center justify-center text-white">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100">Personalize Your AI Wellness Engine</h2>
              <p className="text-xs text-slate-400">Configure your profile parameters to calibrate recommendation models</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1">Age</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 25 })}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:border-teal-500"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Non-binary">Non-binary</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1">Occupation</label>
                <input
                  type="text"
                  value={formData.occupation}
                  onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:border-teal-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1">Avg Sleep Hours: {formData.sleep_hours}h</label>
                <input
                  type="range"
                  min={4}
                  max={12}
                  step={0.5}
                  value={formData.sleep_hours}
                  onChange={(e) => setFormData({ ...formData, sleep_hours: parseFloat(e.target.value) })}
                  className="w-full accent-teal-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1">Self Stress Level: {formData.stress_level}/10</label>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={formData.stress_level}
                  onChange={(e) => setFormData({ ...formData, stress_level: parseInt(e.target.value) })}
                  className="w-full accent-indigo-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1">Exercise Frequency</label>
                <select
                  value={formData.exercise_frequency}
                  onChange={(e) => setFormData({ ...formData, exercise_frequency: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:border-teal-500"
                >
                  <option value="Low">Low (0-1 days/wk)</option>
                  <option value="Moderate">Moderate (2-4 days/wk)</option>
                  <option value="High">High (5+ days/wk)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-2">Preferred Meditation Time</label>
              <div className="grid grid-cols-4 gap-2 text-xs">
                {['Morning', 'Afternoon', 'Evening', 'Night'].map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setFormData({ ...formData, preferred_meditation_time: time })}
                    className={`py-2 rounded-xl border font-medium transition-all ${
                      formData.preferred_meditation_time === time
                        ? 'bg-teal-500/20 border-teal-400 text-teal-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 text-white font-semibold text-xs shadow-lg shadow-teal-500/20 flex items-center justify-center gap-2 transition-all"
            >
              {saving ? 'Calibrating AI Models...' : 'Save Profile & Launch Dashboard'} <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
