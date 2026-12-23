import { act, fireEvent, render, screen } from '@testing-library/react';
import { LETTER } from '../data/letter';
import { LABELS, START, STORY } from '../data/story';
import { startMusicBox } from '../audio/musicBox';
import ChristmasCardPage from '../pages/ChristmasCardPage';

vi.mock('../audio/musicBox', () => ({ startMusicBox: vi.fn(() => () => {}) }));

// WebGL does not exist in jsdom: these tests cover the story, not the drawing.
vi.mock('../scene/createChristmasScene', () => ({
  createChristmasScene: () => ({ showShape: vi.fn(), turn: vi.fn(), burst: vi.fn(), dispose: vi.fn() }),
}));

const LAST_SCENE = STORY.length;
const clickButton = (name) => fireEvent.click(screen.getByRole('button', { name }));

describe('ChristmasCardPage', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    render(<ChristmasCardPage />);
    clickButton(START.open);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('starts with the first scene and the music', () => {
    expect(startMusicBox).toHaveBeenCalled();
    expect(screen.getByText(STORY[0].text)).toBeInTheDocument();
  });

  it('moves on by itself', () => {
    act(() => vi.advanceTimersByTime(7000));

    expect(screen.getByText(STORY[1].text)).toBeInTheDocument();
  });

  it('keeps moving on after the viewer goes to another scene', () => {
    clickButton('Escena 4');
    act(() => vi.advanceTimersByTime(7000));

    expect(screen.getByText(STORY[4].text)).toBeInTheDocument();
  });

  it('offers the letter only in the last scene', () => {
    expect(screen.queryByRole('button', { name: LABELS.openLetter })).not.toBeInTheDocument();

    clickButton(`Escena ${LAST_SCENE}`);
    clickButton(LABELS.openLetter);

    expect(screen.getByRole('dialog', { name: LETTER.greeting })).toBeInTheDocument();
  });

  it('starts again from the letter', () => {
    clickButton(`Escena ${LAST_SCENE}`);
    clickButton(LABELS.openLetter);
    clickButton(LETTER.restart);

    expect(screen.getByText(STORY[0].text)).toBeInTheDocument();
  });
});
