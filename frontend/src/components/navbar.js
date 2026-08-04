import Link from 'next/link';
import { useRouter } from 'next/router';
import { Sparkles, Bell, HeartPulse, UserCheck, Volume2, VolumeX, LogOut, Shield } from 'lucide-react';
import { useAppStore } from '../store/state';
import { soundSynth } from '../utils/sound_synth';

export default function Navbar() {
  const router = useRouter();
  const { user, logoutUser, activeSound, setActiveSound, notificationsCount } = useAppStore();

  const toggleGlobalSound = () => {
    if (activeSound) {
      soundSynth.stop();
      setActiveSound(null);
    } else {
      soundSynth.playRain();
      setActiveSound("Rain");
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-4 lg:px-8 py-3">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-teal-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-300 via-indigo-200 to-teal-400">
              MindSeren <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 ml-1">AI</span>
            </span>
            <p className="text-[10px] text-slate-400 font-medium tracking-wide">Mental Wellness Platform</p>
          </div>
        </Link>

        {/* Quick Ambient Sound Controls & User Navigation */}
        <div className="flex items-center space-x-3">
          <button
            onClick={toggleGlobalSound}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
              activeSound
                ? 'bg-teal-500/20 border-teal-400 text-teal-300 animate-pulse'
                : 'bg-slate-800/60 border-slate-700/60 text-slate-300 hover:border-slate-500'
            }`}
            title="Toggle Ambient Rain Soundscape"
          >
            {activeSound ? <Volume2 className="w-3.5 h-3.5 text-teal-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-400" />}
            <span className="hidden sm:inline">{activeSound ? `Playing: ${activeSound}` : 'Soundscape'}</span>
          </button>

          {/* Notifications */}
          <Link
            href="/dashboard#notifications"
            className="relative p-2 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-300 hover:text-teal-300 transition-colors"
          >
            <Bell className="w-4 h-4" />
            {notificationsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[10px] font-bold flex items-center justify-center text-white">
                {notificationsCount}
              </span>
            )}
          </Link>

          {/* User Profile / Auth State */}
          {user ? (
            <div className="flex items-center space-x-2 pl-2 border-l border-slate-800">
              <Link href="/dashboard" className="flex items-center space-x-2 p-1.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-300 hover:bg-teal-500/20 transition-all">
                <div className="w-7 h-7 rounded-lg bg-teal-600/30 flex items-center justify-center font-bold text-xs text-teal-200">
                  {user.full_name ? user.full_name[0].toUpperCase() : 'U'}
                </div>
                <span className="text-xs font-medium hidden md:inline">{user.full_name || 'Account'}</span>
              </Link>
              <button
                onClick={() => {
                  logoutUser();
                  router.push('/login');
                }}
                className="p-2 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-400 hover:text-rose-400 transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 text-white font-medium text-xs shadow-lg shadow-teal-500/20 transition-all"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
