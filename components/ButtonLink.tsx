import type { AnchorHTMLAttributes } from 'react';
import styles from './ButtonLink.module.css';

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: 'primary' | 'secondary';
};

export function ButtonLink({ variant = 'primary', ...props }: ButtonLinkProps) {
  return <a {...props} className={`${styles.button} ${styles[variant]}`} />;
}
