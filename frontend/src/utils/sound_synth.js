/**
 * Interactive Web Audio Synthesizer for MindSeren AI Ambient Soundscapes
 * Generates Rain, Ocean Waves, Forest Wind, and Binaural Beats directly in browser context.
 */

class SoundSynthesizer {
  constructor() {
    this.ctx = null;
    this.activeNodes = [];
    this.isPlaying = false;
    this.currentType = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playRain() {
    this.stop();
    this.init();
    this.isPlaying = true;
    this.currentType = "Rain";

    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1000, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    whiteNoise.start();
    this.activeNodes.push(whiteNoise, gain);
  }

  playOcean() {
    this.stop();
    this.init();
    this.isPlaying = true;
    this.currentType = "Ocean";

    const bufferSize = this.ctx.sampleRate * 3;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = output[i];
      output[i] *= 3.5; // Pink noise approximation
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
    
    // LFO for wave modulation
    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 0.12; // Wave cycle every ~8 seconds
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 0.15;
    
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);

    noise.connect(gain);
    gain.connect(this.ctx.destination);

    lfo.start();
    noise.start();
    this.activeNodes.push(noise, lfo, gain);
  }

  playBinaural() {
    this.stop();
    this.init();
    this.isPlaying = true;
    this.currentType = "Binaural";

    const oscLeft = this.ctx.createOscillator();
    const oscRight = this.ctx.createOscillator();

    oscLeft.frequency.value = 200; // Base carrier frequency
    oscRight.frequency.value = 206; // 6Hz Theta wave beat difference

    const merger = this.ctx.createChannelMerger(2);
    const gain = this.ctx.createGain();
    gain.gain.value = 0.1;

    oscLeft.connect(merger, 0, 0);
    oscRight.connect(merger, 0, 1);

    merger.connect(gain);
    gain.connect(this.ctx.destination);

    oscLeft.start();
    oscRight.start();
    this.activeNodes.push(oscLeft, oscRight, gain);
  }

  stop() {
    this.activeNodes.forEach(node => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch (e) {}
    });
    this.activeNodes = [];
    this.isPlaying = false;
    this.currentType = null;
  }
}

export const soundSynth = new SoundSynthesizer();
