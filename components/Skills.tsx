import { skillGroups } from '@/content/profile';
import { Section } from './Section';
import styles from './Skills.module.css';

export function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <dl className={styles.table}>
        {skillGroups.map((group) => (
          <div key={group.title} className={styles.row}>
            <dt>{group.title}</dt>
            <dd>
              <ul className={styles.items}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
