import { Calendar } from 'lucide-react';

export default function MoodHeatmap() {
  // Generate 28 days calendar grid representation
  const days = Array.from({ length: 28 }, (_, i) => {
    const dayNum = i + 1;
    const moodScore = Math.floor(Math.random() * 4) + 6; // 6 to 9
    return { day: dayNum, score: moodScore };
  });

  const getHeatmapColor = (score) => {
    if (score >= 9) return "bg-teal-400 text-slate-950 font-bold shadow-sm shadow-teal-400/30";
    if (score >= 8) return "bg-teal-600/60 text-white border border-teal-500/40";
    if (score >= 7) return "bg-indigo-600/40 text-slate-200 border border-indigo-500/30";
    return "bg-slate-800 text-slate-400 border border-slate-700/50";
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3 text-xs text-slate-400">
        <span>Monthly Mood Consistency</span>
        <div className="flex items-center space-x-1.5 text-[10px]">
          <span className="w-2.5 h-2.5 rounded bg-slate-800 border border-slate-700" />
          <span>Low</span>
          <span className="w-2.5 h-2.5 rounded bg-teal-600/60" />
          <span>Good</span>
          <span className="w-2.5 h-2.5 rounded bg-teal-400" />
          <span>Optimal</span>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map((item) => (
          <div
            key={item.day}
            className={`h-9 rounded-xl flex items-center justify-center text-xs transition-transform hover:scale-105 cursor-pointer ${getHeatmapColor(item.score)}`}
            title={`Day ${item.day}: Mood Rating ${item.score}/10`}
          >
            {item.day}
          </div>
        ))}
      </div>
    </div>
  );
}
