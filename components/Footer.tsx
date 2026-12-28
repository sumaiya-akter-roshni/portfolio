import { profile } from '@/content/profile';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.row}`}>
        <p>© 2026 {profile.name}</p>
        <a href="#main">Back to top</a>
      </div>
    </footer>
  );
}
