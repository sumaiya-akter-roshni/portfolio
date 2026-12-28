import type { Metadata } from 'next';
import { ButtonLink } from '@/components/ButtonLink';
import styles from './message.module.css';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className={`container ${styles.wrap}`}>
      <h1>This page does not exist</h1>
      <p>The link may be old. Everything on this site is on the home page.</p>
      <ButtonLink href="/">Go to the home page</ButtonLink>
    </main>
  );
}
