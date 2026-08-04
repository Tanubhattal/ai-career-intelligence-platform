import { Trophy, Award, Flame, CheckCircle, Star, Target } from 'lucide-react';

export default function GamificationCard({ status }) {
  const data = status || {
    xp_points: 380,
    level: 3,
    next_level_xp: 500,
    current_streak: 5,
    longest_streak: 7,
    badges: [
      { id: "b1", name: "First Step", icon: "🌱", unlocked: true },
      { id: "b2", name: "Zen Master", icon: "🧘", unlocked: true },
      { id: "b3", name: "7-Day Streak", icon: "🔥", unlocked: true },
      { id: "b4", name: "Night Serenity", icon: "🌙", unlocked: false }
    ],
    challenges: [
      { id: "c1", title: "Daily Breath Reset", xp: 50, progress: 1, total: 1, completed: true },
      { id: "c2", title: "Mindful Reflector", xp: 100, progress: 1, total: 2, completed: false }
    ]
  };

  const progressPercent = Math.min(100, Math.round((data.xp_points / data.next_level_xp) * 100));

  return (
    <div className="space-y-4">
      {/* Level & XP Overview Header */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-950/60 via-slate-900 to-indigo-950/60 border border-teal-500/30 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-teal-500 flex items-center justify-center text-slate-950 font-extrabold text-lg shadow-lg">
            {data.level}
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
              Level {data.level} Zen Explorer <Star className="w-3.5 h-3.5 text-amber-400 fill-current" />
            </h4>
            <p className="text-[11px] text-slate-400">{data.xp_points} / {data.next_level_xp} XP</p>
          </div>
        </div>

        <div className="text-right">
          <div className="flex items-center space-x-1 text-amber-400 font-bold text-xs">
            <Flame className="w-4 h-4 fill-current" />
            <span>{data.current_streak} Day Streak</span>
          </div>
          <p className="text-[10px] text-slate-400">Best: {data.longest_streak} Days</p>
        </div>
      </div>

      {/* XP Progress Bar */}
      <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
        <div
          className="bg-gradient-to-r from-teal-400 via-indigo-400 to-amber-400 h-full transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Badges Carousel */}
      <div>
        <h5 className="text-xs font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
          <Award className="w-4 h-4 text-teal-400" /> Unlocked Badges
        </h5>
        <div className="grid grid-cols-4 gap-2">
          {data.badges.map((b) => (
            <div
              key={b.id}
              className={`p-2.5 rounded-xl border text-center transition-all ${
                b.unlocked
                  ? 'bg-slate-900/90 border-teal-500/30 text-slate-100 shadow-sm'
                  : 'bg-slate-950/40 border-slate-800 text-slate-600 opacity-50'
              }`}
              title={b.name}
            >
              <div className="text-lg mb-1">{b.icon}</div>
              <span className="text-[10px] font-semibold truncate block">{b.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Active Daily Challenges */}
      <div>
        <h5 className="text-xs font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
          <Target className="w-4 h-4 text-indigo-400" /> Daily Missions
        </h5>
        <div className="space-y-2">
          {data.challenges.map((c) => (
            <div key={c.id} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2.5">
                <CheckCircle className={`w-4 h-4 ${c.completed ? 'text-teal-400' : 'text-slate-600'}`} />
                <div>
                  <span className={`font-semibold ${c.completed ? 'line-through text-slate-400' : 'text-slate-200'}`}>{c.title}</span>
                  <p className="text-[10px] text-slate-400">{c.progress} / {c.total} Completed</p>
                </div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-bold">
                +{c.xp} XP
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
