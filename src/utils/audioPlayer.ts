/**
 * Audio synthesizers using browser Web Audio API.
 * Provides interactive playback for the AI Music and AI Speech project showcases
 * without needing external audio files.
 */

let audioCtx: AudioContext | null = null;
let activeOscillators: (OscillatorNode | AudioNode)[] = [];
let isPlaying = false;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function stopAudioPlayback(): void {
  try {
    activeOscillators.forEach(node => {
      if ('stop' in node && typeof node.stop === 'function') {
        (node as OscillatorNode).stop();
      }
      node.disconnect();
    });
  } catch {
    // Ignore cleanup errors
  }
  activeOscillators = [];
  isPlaying = false;
}

/**
 * Plays a gentle, ambient futuristic harmonic sequence
 * representing AI-assisted generative music.
 */
export function playAmbientSynthesizer(onEnded?: () => void): () => void {
  stopAudioPlayback();
  const ctx = getAudioContext();
  isPlaying = true;

  const notes = [
    { freq: 220.0, time: 0, dur: 1.8 },      // A3
    { freq: 277.18, time: 0.4, dur: 1.8 },   // C#4
    { freq: 329.63, time: 0.8, dur: 2.2 },   // E4
    { freq: 440.0, time: 1.4, dur: 2.0 },    // A4
    { freq: 554.37, time: 2.0, dur: 2.5 },   // C#5
    { freq: 659.25, time: 2.6, dur: 3.0 },   // E5
    { freq: 440.0, time: 3.4, dur: 3.5 },    // A4 resolution
  ];

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.12, ctx.currentTime);
  masterGain.connect(ctx.destination);
  activeOscillators.push(masterGain);

  // Subtle delay / echo effect
  const delay = ctx.createDelay();
  delay.delayTime.value = 0.35;
  const delayFeedback = ctx.createGain();
  delayFeedback.gain.value = 0.3;
  delay.connect(delayFeedback);
  delayFeedback.connect(delay);
  delay.connect(masterGain);
  activeOscillators.push(delay, delayFeedback);

  const startTime = ctx.currentTime + 0.05;

  notes.forEach((note) => {
    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(note.freq, startTime + note.time);

    // Envelope
    noteGain.gain.setValueAtTime(0.0001, startTime + note.time);
    noteGain.gain.exponentialRampToValueAtTime(0.3, startTime + note.time + 0.15);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + note.time + note.dur);

    osc.connect(noteGain);
    noteGain.connect(masterGain);
    noteGain.connect(delay);

    osc.start(startTime + note.time);
    osc.stop(startTime + note.time + note.dur + 0.2);
    activeOscillators.push(osc, noteGain);
  });

  const totalDuration = 6.5 * 1000;
  const timeoutId = window.setTimeout(() => {
    isPlaying = false;
    if (onEnded) onEnded();
  }, totalDuration);

  return () => {
    window.clearTimeout(timeoutId);
    stopAudioPlayback();
  };
}

/**
 * Plays a resonant vocaloid / speech formant frequency sweep
 * representing neural speech synthesis experiments.
 */
export function playSyntheticSpeechFormant(onEnded?: () => void): () => void {
  stopAudioPlayback();
  const ctx = getAudioContext();
  isPlaying = true;

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.1, ctx.currentTime);
  masterGain.connect(ctx.destination);
  activeOscillators.push(masterGain);

  const startTime = ctx.currentTime + 0.05;

  // Formant filtering
  const osc = ctx.createOscillator();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(140, startTime);
  osc.frequency.linearRampToValueAtTime(165, startTime + 1.2);
  osc.frequency.linearRampToValueAtTime(130, startTime + 2.5);

  const filter1 = ctx.createBiquadFilter();
  filter1.type = 'bandpass';
  filter1.frequency.setValueAtTime(700, startTime);
  filter1.frequency.linearRampToValueAtTime(1200, startTime + 1.2);
  filter1.frequency.linearRampToValueAtTime(800, startTime + 2.5);
  filter1.Q.value = 5;

  const voiceGain = ctx.createGain();
  voiceGain.gain.setValueAtTime(0.001, startTime);
  voiceGain.gain.exponentialRampToValueAtTime(0.4, startTime + 0.2);
  voiceGain.gain.exponentialRampToValueAtTime(0.001, startTime + 2.8);

  osc.connect(filter1);
  filter1.connect(voiceGain);
  voiceGain.connect(masterGain);

  osc.start(startTime);
  osc.stop(startTime + 3.0);
  activeOscillators.push(osc, filter1, voiceGain);

  const timeoutId = window.setTimeout(() => {
    isPlaying = false;
    if (onEnded) onEnded();
  }, 3200);

  return () => {
    window.clearTimeout(timeoutId);
    stopAudioPlayback();
  };
}

export function isAudioPlaying(): boolean {
  return isPlaying;
}
