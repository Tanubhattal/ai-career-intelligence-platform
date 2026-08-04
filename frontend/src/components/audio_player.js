import { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Sparkles, CheckCircle2, Music, Radio } from 'lucide-react';
import { soundSynth } from '../utils/sound_synth';

export default function AudioPlayer({ track, onComplete }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  // Determine cover image based on ambient type
  const coverImg = track.ambient_type === "Ocean" ? "/images/ocean.jpg" : "/images/rain.jpg";

  useEffect(() => {
    let interval = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            setCompleted(true);
            soundSynth.stop();
            if (onComplete) onComplete(track);
            return 100;
          }
          return prev + 2;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, track, onComplete]);

  const togglePlay = () => {
    if (isPlaying) {
      soundSynth.stop();
      setIsPlaying(false);
    } else {
      if (track.ambient_type === "Ocean") soundSynth.playOcean();
      else if (track.ambient_type === "Binaural") soundSynth.playBinaural();
      else soundSynth.playRain();
      setIsPlaying(true);
    }
  };

  return (
    <div className="p-4 rounded-2xl glass-card border border-teal-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg hover:border-teal-400/50">
      <div className="flex items-center space-x-4 w-full sm:w-auto">
        {/* Track Artwork Cover */}
        <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-slate-700/80 shadow-md">
          <img src={coverImg} alt={track.title} className="w-full h-full object-cover" />
          {isPlaying && (
            <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center space-x-1">
              <div className="sound-wave-bar" />
              <div className="sound-wave-bar" />
              <div className="sound-wave-bar" />
              <div className="sound-wave-bar" />
            </div>
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <h4 className="text-xs font-bold text-slate-100">{track.title}</h4>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-300 font-semibold border border-teal-500/20">
              {track.category}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">{track.duration_minutes} Mins • {track.instructor || 'Sereni AI Practitioner'}</p>
        </div>
      </div>

      {/* Progress & Controls */}
      <div className="flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-end">
        <div className="w-32 hidden md:block">
          <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden border border-slate-800">
            <div
              className="bg-gradient-to-r from-teal-400 to-indigo-500 h-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <button
          onClick={togglePlay}
          className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold transition-all shadow-md ${
            isPlaying
              ? 'bg-gradient-to-r from-amber-500 to-rose-500 shadow-amber-500/20 scale-105'
              : 'bg-gradient-to-r from-teal-500 to-indigo-600 shadow-teal-500/20 hover:scale-105'
          }`}
        >
          {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
        </button>

        {completed ? (
          <span className="flex items-center text-xs font-semibold text-teal-300 gap-1 bg-teal-500/20 px-3 py-1.5 rounded-xl border border-teal-500/40">
            <CheckCircle2 className="w-3.5 h-3.5" /> +{track.duration_minutes * 10} XP
          </span>
        ) : (
          <span className="text-xs text-teal-300 font-mono font-semibold w-10 text-right">{progress}%</span>
        )}
      </div>
    </div>
  );
}
