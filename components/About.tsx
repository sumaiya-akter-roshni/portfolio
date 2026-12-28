import Image from 'next/image';
import { about, profile } from '@/content/profile';
import styles from './About.module.css';
import { Section } from './Section';

export function About() {
  return (
    <Section id="about" title="About me">
      <div className={styles.layout}>
        <Image
          src="/images/profile.jpg"
          alt={`Portrait of ${profile.name}`}
          width={800}
          height={1000}
          sizes="(max-width: 44rem) 14rem, 18rem"
          className={styles.photo}
        />
        <div>
          <div className={styles.text}>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className={styles.details}>
            {about.details.map((detail) => (
              <div key={detail.label}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
