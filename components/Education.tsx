import { education } from '@/content/profile';
import styles from './Education.module.css';
import { Section } from './Section';

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className={styles.entry}>
        <p className={styles.date}>{education.expected}</p>
        <div>
          <h3 className={styles.school}>{education.school}</h3>
          <p>{education.degree}</p>
          <ul className={styles.points}>
            {education.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
