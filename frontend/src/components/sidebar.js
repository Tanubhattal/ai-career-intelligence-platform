import Link from 'next/link';
import { useRouter } from 'next/router';
import { LayoutDashboard, Smile, BookOpen, HeartHandshake, Headphones, Sparkles, Trophy, BarChart3, ShieldCheck, Flame } from 'lucide-react';
import { useAppStore } from '../store/state';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/mood-tracker', label: 'Mood Tracker', icon: Smile },
  { href: '/journal', label: 'AI Journal', icon: BookOpen },
  { href: '/therapist', label: 'AI Therapist', icon: HeartHandshake },
  { href: '/meditation', label: 'Guided Meditation', icon: Headphones },
  { href: '/recommendations', label: 'Wellness Engine', icon: Sparkles },
  { href: '/analytics', label: 'Analytics & Reports', icon: BarChart3 },
  { href: '/gamification', label: 'Gamification & XP', icon: Trophy },
  { href: '/admin', label: 'Admin Portal', icon: ShieldCheck },
];

export default function Sidebar() {
  const router = useRouter();
  const { user } = useAppStore();

  return (
    <aside className="w-64 hidden lg:block glass-panel border-r border-slate-800/80 p-4 min-h-[calc(100vh-65px)]">
      {/* Gamification Level Quick Widget */}
      <div className="mb-6 p-4 rounded-2xl bg-gradient-to-br from-slate-900/90 to-teal-950/40 border border-teal-500/20 shadow-inner">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-teal-300 flex items-center gap-1">
            <Flame className="w-4 h-4 text-amber-400" /> Streak: 5 Days
          </span>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-200 border border-teal-500/30">
            Lvl 3 Zen
          </span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div className="bg-gradient-to-r from-teal-400 to-indigo-500 h-full w-[65%]" />
        </div>
        <p className="text-[10px] text-slate-400 mt-2 text-right">380 / 500 XP to Level 4</p>
      </div>

      {/* Nav links */}
      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = router.pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-teal-500/20 to-indigo-500/20 border border-teal-500/30 text-teal-200 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-teal-300' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
