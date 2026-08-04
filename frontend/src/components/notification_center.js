import { Bell, Droplets, Headphones, Quote, Sparkles } from 'lucide-react';

export default function NotificationCenter() {
  const notifications = [
    {
      id: 1,
      title: "💧 Hydration Reminder",
      message: "Time for a fresh glass of water to refresh cognitive focus!",
      time: "10m ago",
      icon: Droplets,
      color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20"
    },
    {
      id: 2,
      title: "🧘 Afternoon Meditation",
      message: "Your 10-min stress relief meditation session is ready.",
      time: "1h ago",
      icon: Headphones,
      color: "text-teal-400 bg-teal-500/10 border-teal-500/20"
    },
    {
      id: 3,
      title: "✨ Daily Affirmation",
      message: "“Peace comes from within. Do not seek it without.”",
      time: "3h ago",
      icon: Quote,
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20"
    }
  ];

  return (
    <div className="space-y-3">
      {notifications.map((n) => {
        const Icon = n.icon;
        return (
          <div key={n.id} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start space-x-3 text-xs">
            <div className={`p-2 rounded-lg border ${n.color} shrink-0`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-100">{n.title}</span>
                <span className="text-[10px] text-slate-500">{n.time}</span>
              </div>
              <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">{n.message}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
