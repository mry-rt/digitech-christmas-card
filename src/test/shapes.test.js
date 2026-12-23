import { getFrequency } from '../audio/musicBox';
import { ACCOMPANIMENT, MELODY } from '../data/melody';
import { buildShape } from '../scene/shapes';

const PARTICLE_COUNT = 500;
const countBeats = (notes) => notes.reduce((total, [, beats]) => total + beats, 0);

describe('tree shape', () => {
  it('gives every particle a valid position above the lake', () => {
    const { positions, colors } = buildShape('tree', PARTICLE_COUNT);

    expect(positions).toHaveLength(PARTICLE_COUNT * 3);
    expect(colors).toHaveLength(PARTICLE_COUNT * 3);
    expect(positions.every(Number.isFinite)).toBe(true);
    expect(positions.filter((_, index) => index % 3 === 1).every((height) => height > 0)).toBe(true);
  });
});

describe('music box', () => {
  it('tunes the notes from A4', () => {
    expect(getFrequency('A4')).toBe(440);
    expect(getFrequency('C5')).toBeCloseTo(523.25, 1);
  });

  it('keeps the melody and the accompaniment the same length', () => {
    expect(countBeats(MELODY)).toBe(countBeats(ACCOMPANIMENT));
  });
});
