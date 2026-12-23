import { useEffect, useRef } from 'react';
import Button from '../../atoms/Button/Button';
import styles from './FarewellLetter.module.css';

export default function FarewellLetter({ letter, isOpen, onClose, onRestart }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      // The browser focuses the first button and scrolls to it; the letter starts at the top.
      dialog.scrollTop = 0;
    }
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog ref={dialogRef} className={styles.letter} aria-labelledby="letterGreeting" onClose={onClose}>
      <h2 id="letterGreeting" className={styles.greeting}>
        {letter.greeting}
      </h2>
      {letter.paragraphs.map((paragraph) => (
        <p key={paragraph} className={styles.paragraph}>
          {paragraph}
        </p>
      ))}
      <p className={styles.farewell}>
        {letter.farewell}
        <span className={styles.signature}>{letter.signature}</span>
      </p>
      <div className={styles.actions}>
        <Button variant="wine" onClick={onClose}>
          {letter.close}
        </Button>
        <Button variant="text" onClick={onRestart}>
          {letter.restart}
        </Button>
      </div>
    </dialog>
  );
}
