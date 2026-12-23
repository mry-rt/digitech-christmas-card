// "Noche de paz" (Franz Xaver Gruber, 1818). Each note is [name, beats].
const OPENING = [['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3]];
const MIDDLE = [['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1]];

export const MELODY = [
  ...OPENING, ...OPENING,
  ['D5', 2], ['D5', 1], ['B4', 3], ['C5', 2], ['C5', 1], ['G4', 3],
  ...MIDDLE, ...OPENING, ...MIDDLE, ...OPENING,
  ['D5', 2], ['D5', 1], ['F5', 1.5], ['D5', 0.5], ['B4', 1], ['C5', 3], ['E5', 3],
  ['C5', 1], ['G4', 1], ['E4', 1], ['G4', 1.5], ['F4', 0.5], ['D4', 1], ['C4', 6],
];

const CHORDS = {
  C: ['C3', 'G3', 'E4'],
  F: ['F3', 'C4', 'A4'],
  G: ['G3', 'D4', 'F4'],
};

// One chord per bar of three beats, played as an arpeggio.
const BARS = 'CCCCGGCCFFCCFFCCGGCCCGCC';

export const ACCOMPANIMENT = [...BARS].flatMap((chord) => CHORDS[chord].map((note) => [note, 1]));
