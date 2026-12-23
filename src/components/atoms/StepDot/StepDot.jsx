import styles from './StepDot.module.css';

export default function StepDot({ label, isCurrent, onSelect }) {
  return (
    <button
      type="button"
      className={styles.stepDot}
      aria-label={label}
      aria-current={isCurrent ? 'step' : undefined}
      onClick={onSelect}
    />
  );
}
