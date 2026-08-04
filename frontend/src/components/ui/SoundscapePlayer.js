import { useState } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Radio, ChevronUp, ChevronDown, Sparkles, X } from 'lucide-react';
import { useAudio } from '../../context/AudioContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function SoundscapePlayer() {
  const {
    TRACKS,
    currentTrack,
    currentTrackIndex,
    isPlaying,
    currentTime,
    volume,
    setVolume,
    isMuted,
    isPlayerOpen,
    setIsPlayerOpen,
    playTrack,
    pauseTrack,
    togglePlay,
    nextTrack,
    prevTrack,
    toggleMute
  } = useAudio();

  const [isExpanded, setIsExpanded] = useState(false);

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainder = Math.floor(secs % 60);
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  const progressPercent = Math.min(100, (currentTime / currentTrack.duration) * 100);

  if (!isPlayerOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-0 pointer-events-none"
      >
        <div className="max-w-4xl mx-auto glass-panel rounded-3xl p-3 sm:p-4 border border-teal-500/30 shadow-2xl pointer-events-auto backdrop-blur-2xl">
          {/* Expanded Track Selection Drawer */}
          {isExpanded && (
            <div className="mb-4 pb-4 border-b border-slate-700/60 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-teal-400 flex items-center gap-1.5">
                  <Radio className="w-4 h-4" /> Ambient Soundscape Library
                </span>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {TRACKS.map((t, idx) => (
                  <button
                    key={t.id}
                    onClick={() => playTrack(idx)}
                    className={`p-2.5 rounded-xl text-left border text-xs transition-all flex items-center space-x-3 ${
                      currentTrackIndex === idx
                        ? 'bg-teal-500/20 border-teal-400 text-teal-200'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <img src={t.cover} alt={t.title} className="w-9 h-9 rounded-lg object-cover shrink-0" />
                    <div className="truncate">
                      <span className="font-semibold block truncate">{t.title}</span>
                      <span className="text-[10px] text-slate-400">{t.category}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Main Spotify Player Bar */}
          <div className="flex items-center justify-between gap-4">
            {/* Left: Track Info */}
            <div className="flex items-center space-x-3 min-w-0">
              <div className="relative w-12 h-12 rounded-2xl overflow-hidden shrink-0 border border-slate-700">
                <img src={currentTrack.cover} alt={currentTrack.title} className="w-full h-full object-cover" />
                {isPlaying && (
                  <div className="absolute inset-0 bg-slate-950/60 flex items-center justify-center space-x-1">
                    <div className="sound-wave-bar" />
                    <div className="sound-wave-bar" />
                    <div className="sound-wave-bar" />
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <h4 className="text-xs font-bold text-slate-100 truncate">{currentTrack.title}</h4>
                <p className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-teal-400" /> {currentTrack.category} • MindSeren Audio
                </p>
              </div>
            </div>

            {/* Middle: Controls & Seek Bar */}
            <div className="flex-1 max-w-md hidden sm:flex flex-col items-center space-y-1">
              <div className="flex items-center space-x-4">
                <button onClick={prevTrack} className="text-slate-400 hover:text-white transition-colors" title="Previous Track">
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  onClick={togglePlay}
                  className="w-9 h-9 rounded-full bg-gradient-to-r from-teal-500 to-indigo-600 hover:scale-105 transition-transform flex items-center justify-center text-white shadow-lg shadow-teal-500/20"
                >
                  {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                </button>
                <button onClick={nextTrack} className="text-slate-400 hover:text-white transition-colors" title="Next Track">
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              {/* Seek Progress Bar */}
              <div className="w-full flex items-center space-x-2 text-[10px] text-slate-400 font-mono">
                <span>{formatTime(currentTime)}</span>
                <div className="flex-1 bg-slate-800 rounded-full h-1.5 overflow-hidden border border-slate-700/50">
                  <div
                    className="bg-gradient-to-r from-teal-400 to-indigo-500 h-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <span>{formatTime(currentTrack.duration)}</span>
              </div>
            </div>

            {/* Right: Volume & Expand */}
            <div className="flex items-center space-x-3">
              <button onClick={toggleMute} className="text-slate-400 hover:text-teal-400 transition-colors">
                {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors text-xs flex items-center gap-1 font-medium"
              >
                {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
                <span className="hidden md:inline">Library</span>
              </button>

              <button
                onClick={() => {
                  pauseTrack();
                  setIsPlayerOpen(false);
                }}
                className="text-slate-500 hover:text-slate-300 p-1"
                title="Close Soundscape Player"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
