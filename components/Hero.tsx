import { facts, profile } from '@/content/profile';
import { ButtonLink } from './ButtonLink';
import styles from './Hero.module.css';
import { RideRace } from './RideRace';

export function Hero() {
  return (
    <div className="container">
      <div className={styles.hero}>
        <div>
          <p className={styles.role}>{profile.role}</p>
          <h1 className={styles.headline}>{profile.headline}</h1>
          <p className={styles.summary}>{profile.summary}</p>
          <div className={styles.actions}>
            <ButtonLink href="#projects">View projects</ButtonLink>
            <ButtonLink href={profile.resume} variant="secondary" download>
              Download resume
            </ButtonLink>
          </div>
          <p className={styles.profiles}>
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
          </p>
        </div>
        <RideRace />
      </div>
      <dl className={styles.facts}>
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
