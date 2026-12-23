import Button from '../../atoms/Button/Button';
import Caption from '../../molecules/Caption/Caption';
import Panel from '../../molecules/Panel/Panel';
import styles from './StartPanel.module.css';

export default function StartPanel({ content, onStart }) {
  return (
    <Panel>
      <Caption text={content.text} />
      <Button onClick={onStart}>{content.open}</Button>
      <p className={styles.soundHint}>{content.soundHint}</p>
    </Panel>
  );
}
