import { useState } from 'react';
import Button from '../components/atoms/Button/Button';
import FarewellLetter from '../components/organisms/FarewellLetter/FarewellLetter';
import SceneCanvas from '../components/organisms/SceneCanvas/SceneCanvas';
import StartPanel from '../components/organisms/StartPanel/StartPanel';
import StoryPanel from '../components/organisms/StoryPanel/StoryPanel';
import CardTemplate from '../components/templates/CardTemplate/CardTemplate';
import { LETTER } from '../data/letter';
import { LABELS, START, STORY } from '../data/story';
import { useMusicBox } from '../hooks/useMusicBox';
import { useStory } from '../hooks/useStory';

export default function ChristmasCardPage() {
  const { currentIndex, isStarted, isLastScene, start, goTo, restart } = useStory(STORY.length);
  const { isMusicOn, startMusic, toggleMusic } = useMusicBox();
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  // Browsers only allow sound after a click, so the music starts with this one.
  const handleStart = () => {
    startMusic();
    start();
  };

  const handleRestart = () => {
    setIsLetterOpen(false);
    restart();
  };

  return (
    <CardTemplate
      scene={<SceneCanvas shape={isStarted ? STORY[currentIndex].shape : START.shape} />}
      music={
        isStarted && (
          <Button variant="text" onClick={toggleMusic}>
            {isMusicOn ? LABELS.stopMusic : LABELS.playMusic}
          </Button>
        )
      }
      story={
        isStarted ? (
          <StoryPanel
            scenes={STORY}
            currentIndex={currentIndex}
            isLastScene={isLastScene}
            labels={LABELS}
            onSelect={goTo}
            onOpenLetter={() => setIsLetterOpen(true)}
          />
        ) : (
          <StartPanel content={START} onStart={handleStart} />
        )
      }
      letter={
        <FarewellLetter
          letter={LETTER}
          isOpen={isLetterOpen}
          onClose={() => setIsLetterOpen(false)}
          onRestart={handleRestart}
        />
      }
    />
  );
}
