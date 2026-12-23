import Button from '../../atoms/Button/Button';
import Caption from '../../molecules/Caption/Caption';
import Panel from '../../molecules/Panel/Panel';
import StoryNavigation from '../../molecules/StoryNavigation/StoryNavigation';

export default function StoryPanel({ scenes, currentIndex, isLastScene, labels, onSelect, onOpenLetter }) {
  const { title, text } = scenes[currentIndex];

  return (
    <Panel>
      <Caption title={title} text={text} />
      {isLastScene && <Button onClick={onOpenLetter}>{labels.openLetter}</Button>}
      <StoryNavigation scenes={scenes} currentIndex={currentIndex} label={labels.navigation} onSelect={onSelect} />
    </Panel>
  );
}
