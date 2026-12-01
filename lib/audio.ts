// lib/audio.ts

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

let context: AudioContext | null = null;

let userMuted = false;      // the player's Sound On/Off button
let platformMuted = false;  // CrazyGames settings.muteAudio (always wins)
let adMuted = false;        // a CrazyGames video ad is playing

let musicWanted = false;
let musicTimer: number | null = null;
let nextNoteTime = 0;
let noteIndex = 0;

const MUSIC_NOTES = [261.63, 329.63, 392.0, 329.63, 293.66, 349.23, 440.0, 349.23];
const NOTE_LENGTH = 0.22;
const SCHEDULE_AHEAD = 0.15;
const MUSIC_VOLUME = 0.04;

function isSilenced(): boolean {
  return userMuted || platformMuted || adMuted;
}

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!context) {
    const Ctor = window.AudioContext ?? (window as WebkitWindow).webkitAudioContext;
    if (!Ctor) return null;
    context = new Ctor();
  }
  if (context.state === 'suspended') void context.resume();
  return context;
}

interface ToneOptions {
  type?: OscillatorType;
  delay?: number;
  volume?: number;
  endFrequency?: number;
}

function playTone(frequency: number, duration: number, options: ToneOptions = {}) {
  if (isSilenced()) return;
  const audio = getContext();
  if (!audio) return;

  const { type = 'sine', delay = 0, volume = 0.2, endFrequency } = options;
  const start = audio.currentTime + delay;

  const oscillator = audio.createOscillator();
  const gain = audio.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  if (endFrequency) {
    oscillator.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);
  }

  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

  oscillator.connect(gain);
  gain.connect(audio.destination);
  oscillator.start(start);
  oscillator.stop(start + duration);
}

// ---------- Sound effects ----------

export function playClick() {
  playTone(1400, 0.03, { type: 'square', volume: 0.05 });
}

export function playCorrect() {
  playTone(660, 0.12, { volume: 0.2 });
  playTone(990, 0.18, { delay: 0.1, volume: 0.2 });
}

export function playWrong() {
  playTone(200, 0.3, { type: 'sawtooth', volume: 0.15 });
}

export function playPointsLost() {
  playTone(520, 0.4, { type: 'triangle', endFrequency: 260, volume: 0.18 });
}

export function playStart() {
  playTone(300, 0.3, { type: 'triangle', endFrequency: 900, volume: 0.2 });
  playTone(900, 0.15, { delay: 0.3, volume: 0.2 });
}

export function playGameOver() {
  const notes = [392, 330, 262, 196];
  notes.forEach((frequency, i) => {
    playTone(frequency, 0.35, { type: 'triangle', delay: i * 0.3, volume: 0.2 });
  });
}

// ---------- Background music ----------

function scheduleNotes() {
  const audio = getContext();
  if (!audio || isSilenced()) return;

  if (nextNoteTime < audio.currentTime) nextNoteTime = audio.currentTime;

  while (nextNoteTime < audio.currentTime + SCHEDULE_AHEAD) {
    playTone(MUSIC_NOTES[noteIndex % MUSIC_NOTES.length], NOTE_LENGTH * 0.9, {
      type: 'triangle',
      volume: MUSIC_VOLUME,
      delay: nextNoteTime - audio.currentTime,
    });
    noteIndex++;
    nextNoteTime += NOTE_LENGTH;
  }
}

function beginScheduler() {
  if (musicTimer !== null) return;
  const audio = getContext();
  if (!audio) return;
  nextNoteTime = audio.currentTime + 0.05;
  musicTimer = window.setInterval(scheduleNotes, 50);
}

function endScheduler() {
  if (musicTimer !== null) {
    window.clearInterval(musicTimer);
    musicTimer = null;
  }
}

/** Starts or stops the music loop to match the current mute state. */
function updateMusic() {
  if (musicWanted && !isSilenced()) beginScheduler();
  else endScheduler();
}

export function startMusic() {
  musicWanted = true;
  noteIndex = 0;
  updateMusic();
}

export function stopMusic() {
  musicWanted = false;
  endScheduler();
}

// ---------- Mute controls ----------

/** The player's Sound On/Off button. Returns the new muted state. */
export function toggleMute(): boolean {
  userMuted = !userMuted;
  updateMusic();
  return userMuted;
}

export function isMuted(): boolean {
  return userMuted;
}

/** Called from the CrazyGames settings listener. */
export function setPlatformMute(muted: boolean) {
  platformMuted = muted;
  updateMusic();
}

/** Called around CrazyGames video ads. */
export function setAdMute(muted: boolean) {
  adMuted = muted;
  updateMusic();
}
