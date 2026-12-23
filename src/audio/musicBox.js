import { ACCOMPANIMENT, MELODY } from '../data/melody';

const SECONDS_PER_BEAT = 0.62;
const LOOP_PAUSE_SECONDS = 2;
const SEMITONES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
// A music box sounds like a sine wave with a few short, high overtones.
const OVERTONES = [
  { ratio: 1, level: 1, seconds: 2.2 },
  { ratio: 3, level: 0.22, seconds: 0.9 },
  { ratio: 5.4, level: 0.08, seconds: 0.35 },
];

export function getFrequency(note) {
  const semitonesFromA4 = SEMITONES[note[0]] - 9 + (Number(note[1]) - 4) * 12;
  return 440 * 2 ** (semitonesFromA4 / 12);
}

function playNote(context, output, note, startTime, volume) {
  OVERTONES.forEach(({ ratio, level, seconds }) => {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    // One octave higher than written, as in a real music box.
    oscillator.frequency.value = getFrequency(note) * 2 * ratio;
    envelope.gain.setValueAtTime(0, startTime);
    envelope.gain.linearRampToValueAtTime(volume * level, startTime + 0.008);
    envelope.gain.exponentialRampToValueAtTime(0.0001, startTime + seconds);
    oscillator.connect(envelope).connect(output);
    oscillator.start(startTime);
    oscillator.stop(startTime + seconds);
  });
}

function schedulePart(context, output, notes, startTime, volume) {
  return notes.reduce((time, [note, beats]) => {
    playNote(context, output, note, time, volume);
    return time + beats * SECONDS_PER_BEAT;
  }, startTime);
}

/** Starts the music and returns the function that stops it. */
export function startMusicBox() {
  const context = new AudioContext();
  let timeoutId = 0;

  const playLoop = () => {
    const startTime = context.currentTime + 0.1;
    const endTime = schedulePart(context, context.destination, MELODY, startTime, 0.13);
    schedulePart(context, context.destination, ACCOMPANIMENT, startTime, 0.045);
    timeoutId = setTimeout(playLoop, (endTime - startTime + LOOP_PAUSE_SECONDS) * 1000);
  };

  playLoop();

  return () => {
    clearTimeout(timeoutId);
    context.close();
  };
}
