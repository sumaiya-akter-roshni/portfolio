import { profile } from '@/content/profile';
import { ButtonLink } from './ButtonLink';
import styles from './Contact.module.css';
import { Section } from './Section';

export function Contact() {
  const mailHref = profile.email ? `mailto:${profile.email}` : null;

  return (
    <Section id="contact" title="Hiring an intern?">
      <p className={styles.text}>
        I am looking for an on-site full-stack or software engineering internship in Dhaka, starting February 2027.
      </p>
      {mailHref && (
        <p className={styles.address}>
          <a href={mailHref}>{profile.email}</a>
        </p>
      )}
      <div className={styles.actions}>
        {mailHref && <ButtonLink href={mailHref}>Email me</ButtonLink>}
        <ButtonLink href={profile.linkedin} variant={mailHref ? 'secondary' : 'primary'}>
          LinkedIn
        </ButtonLink>
        <ButtonLink href={profile.github} variant="secondary">
          GitHub
        </ButtonLink>
      </div>
    </Section>
  );
}
