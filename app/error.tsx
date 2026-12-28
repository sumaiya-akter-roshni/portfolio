'use client';

import { useEffect } from 'react';
import buttonStyles from '@/components/ButtonLink.module.css';
import styles from './message.module.css';

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className={`container ${styles.wrap}`}>
      <h1>The page could not load</h1>
      <p>Something failed while showing this page. Try loading it again.</p>
      <button type="button" className={`${buttonStyles.button} ${buttonStyles.primary}`} onClick={reset}>
        Try again
      </button>
    </main>
  );
}
