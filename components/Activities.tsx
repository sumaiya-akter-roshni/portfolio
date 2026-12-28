import { activities, type Activity, research } from '@/content/profile';
import styles from './Activities.module.css';
import { Section } from './Section';

function ActivityList({ title, items }: { title: string; items: Activity[] }) {
  return (
    <div>
      <h3 className={styles.groupTitle}>{title}</h3>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.title}>
            <h4 className={styles.itemTitle}>{item.title}</h4>
            <p className={styles.meta}>{item.meta}</p>
            <p>{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Activities() {
  return (
    <Section id="activities" title="Research and activities">
      <div className={styles.columns}>
        <ActivityList title="Conference papers" items={research} />
        <ActivityList title="Hackathons, contests and certificates" items={activities} />
      </div>
    </Section>
  );
}
