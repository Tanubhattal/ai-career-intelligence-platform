import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Navbar from '../../components/layout/Navbar';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import { Play, Pause, Square, HeartPulse, Activity, Sparkles, Volume2, CheckCircle2, ArrowRight } from 'lucide-react';
import { soundSynth } from '../../utils/sound_synth';
import { useAudio } from '../../context/AudioContext';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';

export default function ActiveSessionPage() {
  const router = useRouter();
  const { title, duration = 10, category = 'Stress Relief', ambient = 'Rain' } = router.query;
  const totalSeconds = (parseInt(duration) || 10) * 60;

  const [timeLeft, setTimeLeft] = useState(totalSeconds);
  const [isActive, setIsActive] = useState(true);
  const [ambientSound, setAmbientSound] = useState(ambient || 'Rain');

  // Simulated Live Biofeedback Data (Heart Rate BPM & Relaxation Index)
  const [biofeedbackData, setBiofeedbackData] = useState([
    { time: '0s', bpm: 78, relaxation: 45 },
    { time: '10s', bpm: 75, relaxation: 52 },
    { time: '20s', bpm: 72, relaxation: 60 },
    { time: '30s', bpm: 68, relaxation: 74 },
    { time: '40s', bpm: 65, relaxation: 82 }
  ]);

  useEffect(() => {
    // Start ambient sound
    if (ambientSound === 'Ocean') soundSynth.playOcean();
    else if (ambientSound === 'Binaural') soundSynth.playBinaural();
    else if (ambientSound !== 'Silence') soundSynth.playRain();

    return () => {
      soundSynth.stop();
    };
  }, [ambientSound]);

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
        
        // Periodically update mock biofeedback graph
        if (timeLeft % 5 === 0) {
          setBiofeedbackData((prev) => {
            const last = prev[prev.length - 1];
            const newTime = `${(totalSeconds - timeLeft)}s`;
            const newBpm = Math.max(58, last.bpm - (Math.random() > 0.3 ? 1 : 0));
            const newRelaxation = Math.min(98, last.relaxation + (Math.random() > 0.2 ? 2 : 0));
            return [...prev.slice(-8), { time: newTime, bpm: newBpm, relaxation: newRelaxation }];
          });
        }
      }, 1000);
    } else if (timeLeft === 0) {
      handleFinishSession();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleSound = (soundType) => {
    soundSynth.stop();
    setAmbientSound(soundType);
  };

  const handleFinishSession = () => {
    soundSynth.stop();
    router.push({
      pathname: '/meditation/summary',
      query: {
        title: title || 'Guided Mindful Meditation',
        duration: duration || 10,
        category: category || 'Stress Relief'
      }
    });
  };

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainder = Math.floor(secs % 60);
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  const progressPercent = Math.min(100, Math.round(((totalSeconds - timeLeft) / totalSeconds) * 100));

  return (
    <>
      <Head>
        <title>Active Meditation Session – MindSeren AI</title>
      </Head>

      <div className="min-h-screen flex flex-col justify-between">
        <Navbar />

        <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 space-y-8">
          {/* Header */}
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-teal-400 uppercase tracking-widest px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30">
              Active Mindfulness Session
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">{title || '10-Minute Deep Stress Relief'}</h1>
            <p className="text-xs text-slate-400">{category} • Live Biofeedback Syncing</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Left: Timer Ring */}
            <GlassCard className="flex flex-col items-center justify-center p-8 text-center space-y-6">
              <div className="relative w-56 h-56 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="112" cy="112" r="96" className="stroke-slate-800" strokeWidth="8" fill="none" />
                  <circle
                    cx="112"
                    cy="112"
                    r="96"
                    className="stroke-teal-400 transition-all duration-500"
                    strokeWidth="8"
                    strokeDasharray={603}
                    strokeDashoffset={603 - (603 * progressPercent) / 100}
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-extrabold font-mono text-teal-300">{formatTime(timeLeft)}</span>
                  <span className="text-xs font-semibold text-slate-400 mt-1 uppercase tracking-wider">
                    {isActive ? 'In Progress' : 'Paused'}
                  </span>
                </div>
              </div>

              {/* Player Controls */}
              <div className="flex items-center space-x-3">
                <Button
                  onClick={() => setIsActive(!isActive)}
                  variant="primary"
                  icon={isActive ? Pause : Play}
                >
                  {isActive ? 'Pause' : 'Resume'}
                </Button>

                <Button
                  onClick={handleFinishSession}
                  variant="secondary"
                  icon={CheckCircle2}
                >
                  End & Submit
                </Button>
              </div>

              {/* Ambient Soundscape Toggles */}
              <div className="w-full pt-4 border-t border-slate-800">
                <span className="text-[11px] font-semibold text-slate-400 block mb-2">Ambient Background Sound</span>
                <div className="grid grid-cols-4 gap-1.5 text-[10px]">
                  {['Rain', 'Ocean', 'Binaural', 'Silence'].map((snd) => (
                    <button
                      key={snd}
                      onClick={() => toggleSound(snd)}
                      className={`py-1.5 rounded-xl border font-semibold transition-all ${
                        ambientSound === snd
                          ? 'bg-teal-500/20 border-teal-400 text-teal-300'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {snd}
                    </button>
                  ))}
                </div>
              </div>
            </GlassCard>

            {/* Right: Live Biofeedback Graph */}
            <GlassCard title="Simulated Biofeedback Readout" icon={HeartPulse}>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 flex items-center gap-1">
                    <Activity className="w-4 h-4 text-rose-400 animate-pulse" /> Heart Rate: <strong className="text-rose-300">{biofeedbackData[biofeedbackData.length - 1].bpm} BPM</strong>
                  </span>
                  <span className="text-slate-400 flex items-center gap-1">
                    <Sparkles className="w-4 h-4 text-teal-400" /> Relaxation: <strong className="text-teal-300">{biofeedbackData[biofeedbackData.length - 1].relaxation}%</strong>
                  </span>
                </div>

                <div className="w-full h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={biofeedbackData}>
                      <XAxis dataKey="time" stroke="#64748b" fontSize={10} />
                      <YAxis stroke="#64748b" fontSize={10} domain={[40, 100]} />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }} />
                      <Line type="monotone" dataKey="bpm" name="Heart Rate (BPM)" stroke="#f43f5e" strokeWidth={2.5} dot={false} />
                      <Line type="monotone" dataKey="relaxation" name="Relaxation Index %" stroke="#14b8a6" strokeWidth={2.5} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  💡 *Biofeedback Note*: Parasympathetic activation detected. Heart rate variability is stabilizing steadily.
                </p>
              </div>
            </GlassCard>
          </div>
        </main>
      </div>
    </>
  );
}
