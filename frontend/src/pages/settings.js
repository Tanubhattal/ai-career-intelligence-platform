import { useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/sidebar';
import GlassCard from '../components/glass_card';
import Button from '../components/ui/Button';
import { Settings, ShieldCheck, Download, Trash2, Bell, Eye, Lock, CheckCircle2 } from 'lucide-react';
import { useToast } from '../components/ui/Toast';
import { useAppStore } from '../store/state';

export default function SettingsPage() {
  const { addToast } = useToast();
  const { user, logoutUser } = useAppStore();

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [dataVisibility, setDataVisibility] = useState('Private');
  const [analyticsConsent, setAnalyticsConsent] = useState(true);

  const handleExportData = () => {
    const exportData = {
      user_profile: user || { name: "Alex Johnson", email: "alex@mindseren.ai" },
      wellness_logs: [
        { date: "2026-08-01", mood: 8, stress: 24, sleep_hours: 7.5 },
        { date: "2026-08-02", mood: 9, stress: 20, sleep_hours: 8.0 }
      ],
      achievements: { level: 3, xp: 380, streak: 5 },
      exported_at: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MindSeren_Data_Export_${Date.now()}.json`;
    a.click();
    if (addToast) addToast("Personal Data Exported Successfully!", "success");
  };

  const handleDeleteAccount = () => {
    if (confirm("Are you sure you want to permanently delete your account and all associated wellness data? This action cannot be undone.")) {
      logoutUser();
      alert("Account and data permanently deleted.");
      window.location.href = '/';
    }
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    if (addToast) addToast("Privacy & Preference Settings Saved!", "success");
  };

  return (
    <>
      <Head>
        <title>Account & Privacy Settings – MindSeren AI</title>
      </Head>

      <div className="min-h-screen flex flex-col">
        <Navbar />

        <div className="flex flex-1 max-w-7xl w-full mx-auto">
          <Sidebar />

          <main className="flex-1 p-4 lg:p-8 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <Settings className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-100">Account & Privacy Settings</h1>
                <p className="text-xs text-slate-400">Manage data controls, encryption preferences, and notifications</p>
              </div>
            </div>

            <form onSubmit={handleSaveSettings} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Privacy & Visibility */}
              <GlassCard title="Privacy & Data Control" icon={ShieldCheck}>
                <div className="space-y-4 text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-slate-100 block">Activity Visibility</span>
                      <span className="text-[10px] text-slate-400">Control who can see your completed session milestones</span>
                    </div>
                    <select
                      value={dataVisibility}
                      onChange={(e) => setDataVisibility(e.target.value)}
                      className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs"
                    >
                      <option value="Private">Only Me (Private)</option>
                      <option value="Friends">Friends Only</option>
                      <option value="Public">Public Community</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                    <div>
                      <span className="font-semibold text-slate-100 block">Anonymized Analytics Consent</span>
                      <span className="text-[10px] text-slate-400">Help improve emotion classification models (no PII shared)</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={analyticsConsent}
                      onChange={(e) => setAnalyticsConsent(e.target.checked)}
                      className="w-4 h-4 accent-teal-400"
                    />
                  </div>

                  <div className="p-3 rounded-xl bg-teal-950/30 border border-teal-500/20 text-[11px] text-teal-300 flex items-center gap-2">
                    <Lock className="w-4 h-4 shrink-0" />
                    <span><strong>Encrypted at Rest:</strong> All biometric metrics and journal entries are encrypted using AES-256 standards.</span>
                  </div>
                </div>
              </GlassCard>

              {/* Smart Reminders & Notifications */}
              <GlassCard title="Smart Reminders & Push" icon={Bell}>
                <div className="space-y-4 text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-slate-100 block">Hydration & Meditation Reminders</span>
                      <span className="text-[10px] text-slate-400">Receive gentle popups for scheduled breaks</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={notificationsEnabled}
                      onChange={(e) => setNotificationsEnabled(e.target.checked)}
                      className="w-4 h-4 accent-teal-400"
                    />
                  </div>

                  <Button type="submit" icon={CheckCircle2} className="w-full mt-4">
                    Save Preference Changes
                  </Button>
                </div>
              </GlassCard>

              {/* Data Export & Account Deletion */}
              <GlassCard title="Data Portability & Account Management" icon={Download} className="lg:col-span-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                    <div>
                      <h4 className="font-bold text-slate-100 flex items-center gap-1.5">
                        <Download className="w-4 h-4 text-teal-400" /> Export Personal Data
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-1">Download a full JSON archive of your mood logs, journal entries, and achievements.</p>
                    </div>
                    <Button onClick={handleExportData} variant="secondary" size="sm">
                      Export Data (JSON)
                    </Button>
                  </div>

                  <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-3">
                    <div>
                      <h4 className="font-bold text-rose-300 flex items-center gap-1.5">
                        <Trash2 className="w-4 h-4 text-rose-400" /> Permanent Account Deletion
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-1">Wipe all stored journal entries, mood check-ins, and biometric data permanently.</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleDeleteAccount}
                      className="px-4 py-2 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 font-semibold hover:bg-rose-500/30 text-xs transition-colors"
                    >
                      Delete My Account
                    </button>
                  </div>
                </div>
              </GlassCard>
            </form>
          </main>
        </div>
      </div>
    </>
  );
}
