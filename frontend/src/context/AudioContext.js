import { createContext, useContext, useState, useEffect } from 'react';
import { soundSynth } from '../utils/sound_synth';

const AudioContext = createContext();

export const TRACKS = [
  { id: 'rain', title: 'Forest Rain Decompression', category: 'Rain', duration: 900, cover: '/images/rain.jpg', type: 'Rain' },
  { id: 'ocean', title: 'Ocean Wave Delta Sleep', category: 'Ocean', duration: 600, cover: '/images/ocean.jpg', type: 'Ocean' },
  { id: 'forest', title: 'Pines & Mountain Breeze', category: 'Forest', duration: 720, cover: '/images/rain.jpg', type: 'Rain' },
  { id: 'binaural', title: 'Theta 6Hz Deep Focus Beats', category: 'Binaural', duration: 1200, cover: '/images/ocean.jpg', type: 'Binaural' },
  { id: 'whitenoise', title: 'Zen Air Clarity Soundscape', category: 'White Noise', duration: 600, cover: '/images/rain.jpg', type: 'Rain' }
];

export function AudioProvider({ children }) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    let interval = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= currentTrack.duration) {
            nextTrack();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTrackIndex]);

  const playTrack = (index = currentTrackIndex) => {
    setCurrentTrackIndex(index);
    const targetTrack = TRACKS[index];
    soundSynth.stop();
    if (targetTrack.type === 'Ocean') soundSynth.playOcean();
    else if (targetTrack.type === 'Binaural') soundSynth.playBinaural();
    else soundSynth.playRain();

    setIsPlaying(true);
    setIsPlayerOpen(true);
  };

  const pauseTrack = () => {
    soundSynth.stop();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) pauseTrack();
    else playTrack(currentTrackIndex);
  };

  const nextTrack = () => {
    const nextIdx = (currentTrackIndex + 1) % TRACKS.length;
    playTrack(nextIdx);
  };

  const prevTrack = () => {
    const prevIdx = (currentTrackIndex - 1 + TRACKS.length) % TRACKS.length;
    playTrack(prevIdx);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (!isMuted) soundSynth.stop();
    else if (isPlaying) playTrack(currentTrackIndex);
  };

  return (
    <AudioContext.Provider value={{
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
    }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  return useContext(AudioContext);
}
