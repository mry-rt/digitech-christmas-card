import styles from './Panel.module.css';

/** Area for the text and the buttons, over the 3D scene. */
export default function Panel({ children }) {
  return <section className={styles.panel}>{children}</section>;
}
