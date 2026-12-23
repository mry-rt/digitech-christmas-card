import styles from './Button.module.css';

export default function Button({ variant = 'primary', children, ...buttonProps }) {
  return (
    <button type="button" className={`${styles.button} ${styles[variant]}`} {...buttonProps}>
      {children}
    </button>
  );
}
