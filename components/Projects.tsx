import { featuredProjects, smallProjects } from '@/content/profile';
import { ProjectCard } from './ProjectCard';
import styles from './Projects.module.css';
import { Section } from './Section';

export function Projects() {
  return (
    <Section id="projects" title="Featured projects">
      <div className={styles.featured}>
        {featuredProjects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
      <h3 className={styles.moreHeading}>Smaller projects</h3>
      <ul className={styles.more}>
        {smallProjects.map((project) => (
          <li key={project.name}>
            <a href={project.href}>{project.name}</a>
            <p>{project.summary}</p>
            <p className={styles.moreStack}>{project.stack}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
