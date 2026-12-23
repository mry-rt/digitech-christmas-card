import styles from './Caption.module.css';

const SECONDS_BETWEEN_WORDS = 0.09;

/** The words appear one after another; screen readers get the whole sentence. */
export default function Caption({ title, text }) {
  return (
    <div className={styles.caption} aria-live="polite">
      {title && <h1 className={styles.title}>{title}</h1>}
      <p key={text} className={styles.text}>
        <span className={styles.fullText}>{text}</span>
        {text.split(' ').map((word, index) => (
          <span
            key={`${word}-${index}`}
            className={styles.word}
            style={{ animationDelay: `${0.5 + index * SECONDS_BETWEEN_WORDS}s` }}
            aria-hidden="true"
          >
            {word}{' '}
          </span>
        ))}
      </p>
    </div>
  );
}
