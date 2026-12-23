import styles from './CardTemplate.module.css';

/** Places the scene behind and the interface on top. It knows about layout, not about content. */
export default function CardTemplate({ scene, music, story, letter }) {
  return (
    <main className={styles.card}>
      <div className={styles.scene}>{scene}</div>
      <div className={styles.music}>{music}</div>
      <div className={styles.story}>{story}</div>
      {letter}
    </main>
  );
}
