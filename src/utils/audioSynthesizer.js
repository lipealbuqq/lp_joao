/**
 * Web Audio API Synthesizer for Campaign Jingles Demonstration
 * Plays real upbeat campaign rhythm melody with brass/synth chords.
 */

let audioCtx = null;
let currentOscillators = [];
let isPlayingTrackId = null;

export function playSynthesizedJingle(jingle, onEnded) {
  stopSynthesizedJingle();

  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();
  } catch (e) {
    console.error('AudioContext not supported', e);
    return null;
  }

  isPlayingTrackId = jingle.id;

  const bpm = jingle.bpm || 135;
  const beatDuration = 60 / bpm;
  const baseFreq = jingle.audioToneFrequency || 440;

  // Melody frequencies for classic Brazilian political campaign hook (Major Triad / Arpeggio)
  const notes = [
    baseFreq,          // Root
    baseFreq * 1.25,   // Major 3rd
    baseFreq * 1.5,    // 5th
    baseFreq * 2.0,    // Octave
    baseFreq * 1.5,
    baseFreq * 1.25,
    baseFreq * 2.0,
    baseFreq * 1.75
  ];

  const now = audioCtx.currentTime;
  const masterGain = audioCtx.createGain();
  masterGain.gain.setValueAtTime(0.3, now);
  masterGain.connect(audioCtx.destination);

  // Loop melody notes for ~25 seconds for demo
  const totalNotes = 40;
  for (let i = 0; i < totalNotes; i++) {
    const osc = audioCtx.createOscillator();
    const noteGain = audioCtx.createGain();

    const noteFreq = notes[i % notes.length];
    const startTime = now + i * (beatDuration * 0.5);
    const duration = beatDuration * 0.45;

    osc.type = i % 2 === 0 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(noteFreq, startTime);

    // Envelope
    noteGain.gain.setValueAtTime(0.01, startTime);
    noteGain.gain.exponentialRampToValueAtTime(0.4, startTime + 0.05);
    noteGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(noteGain);
    noteGain.connect(masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration);

    currentOscillators.push(osc);
  }

  // Bass beat
  for (let i = 0; i < totalNotes / 2; i++) {
    const kickOsc = audioCtx.createOscillator();
    const kickGain = audioCtx.createGain();
    const startTime = now + i * beatDuration;

    kickOsc.type = 'sine';
    kickOsc.frequency.setValueAtTime(120, startTime);
    kickOsc.frequency.exponentialRampToValueAtTime(30, startTime + 0.15);

    kickGain.gain.setValueAtTime(0.6, startTime);
    kickGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.2);

    kickOsc.connect(kickGain);
    kickGain.connect(masterGain);

    kickOsc.start(startTime);
    kickOsc.stop(startTime + 0.25);

    currentOscillators.push(kickOsc);
  }

  const durationSec = (totalNotes * beatDuration * 0.5);
  setTimeout(() => {
    if (isPlayingTrackId === jingle.id) {
      isPlayingTrackId = null;
      if (onEnded) onEnded();
    }
  }, durationSec * 1000);

  return {
    stop: stopSynthesizedJingle,
    audioCtx
  };
}

export function stopSynthesizedJingle() {
  if (currentOscillators.length > 0) {
    currentOscillators.forEach(osc => {
      try { osc.stop(); } catch (e) {}
    });
    currentOscillators = [];
  }
  if (audioCtx && audioCtx.state !== 'closed') {
    try { audioCtx.close(); } catch (e) {}
  }
  audioCtx = null;
  isPlayingTrackId = null;
}

export function getCurrentlyPlayingId() {
  return isPlayingTrackId;
}
