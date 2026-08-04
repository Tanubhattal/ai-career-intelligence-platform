import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function MoodChart({ data }) {
  const chartData = data || [
    { day: "Mon", mood: 7, stress: 35 },
    { day: "Tue", mood: 8, stress: 28 },
    { day: "Wed", mood: 6, stress: 45 },
    { day: "Thu", mood: 9, stress: 20 },
    { day: "Fri", mood: 8, stress: 24 },
    { day: "Sat", mood: 9, stress: 15 },
    { day: "Sun", mood: 9, stress: 18 }
  ];

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="moodGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.0} />
            </linearGradient>
            <linearGradient id="stressGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
          <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
          <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} domain={[0, 10]} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0f172a',
              borderColor: '#334155',
              borderRadius: '12px',
              fontSize: '12px',
              color: '#f8fafc'
            }}
          />
          <Area type="monotone" dataKey="mood" name="Mood Rating (1-10)" stroke="#14b8a6" strokeWidth={3} fillOpacity={1} fill="url(#moodGrad)" />
          <Area type="monotone" dataKey="stress" name="Stress Score (0-100)" stroke="#6366f1" strokeWidth={2} strokeDasharray="4 4" fillOpacity={1} fill="url(#stressGrad)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
