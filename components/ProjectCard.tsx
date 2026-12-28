import Image from 'next/image';
import type { FeaturedProject } from '@/content/profile';
import { ButtonLink } from './ButtonLink';
import styles from './ProjectCard.module.css';

export function ProjectCard({ project }: { project: FeaturedProject }) {
  const hasImages = project.images.length > 0;
  const isPhonePair = project.images.length > 1;

  return (
    <article className={styles.card} data-media={hasImages}>
      <div>
        <h3 className={styles.name}>{project.name}</h3>
        <p className={styles.kind}>{project.kind}</p>
        <p className={styles.summary}>{project.summary}</p>
        <h4 className={styles.workHeading}>What I built</h4>
        <ul className={styles.work}>
          {project.contributions.map((contribution) => (
            <li key={contribution}>{contribution}</li>
          ))}
        </ul>
        <p className={styles.stack}>
          <span className={styles.stackLabel}>Built with</span> {project.stack.join(', ')}
        </p>
        <div className={styles.links}>
          {project.links.map((link, index) => (
            <ButtonLink
              key={link.href}
              href={link.href}
              variant={index === 0 && project.links.length > 1 ? 'primary' : 'secondary'}
              aria-label={`${link.label} for ${project.name}`}
            >
              {link.label}
            </ButtonLink>
          ))}
        </div>
      </div>
      {hasImages && (
        <figure className={styles.media}>
          <div className={isPhonePair ? styles.phones : styles.screen}>
            {project.images.map(({ alt, ...image }) => (
              <Image
                key={image.src}
                {...image}
                alt={alt}
                sizes={isPhonePair ? '13rem' : '(max-width: 56rem) 90vw, 34rem'}
              />
            ))}
          </div>
          {project.caption && <figcaption>{project.caption}</figcaption>}
        </figure>
      )}
    </article>
  );
}
