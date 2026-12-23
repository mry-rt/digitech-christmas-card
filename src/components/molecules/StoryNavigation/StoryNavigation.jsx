import StepDot from '../../atoms/StepDot/StepDot';
import styles from './StoryNavigation.module.css';

export default function StoryNavigation({ scenes, currentIndex, label, onSelect }) {
  return (
    <nav className={styles.navigation} aria-label={label}>
      {scenes.map(({ id }, index) => (
        <StepDot
          key={id}
          label={`Escena ${index + 1}`}
          isCurrent={index === currentIndex}
          onSelect={() => onSelect(index)}
        />
      ))}
    </nav>
  );
}
