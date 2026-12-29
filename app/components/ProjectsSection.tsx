import Link from 'next/link';
import { projectIds, projects, sources } from '@/app/data/evidence';
import { pagePath } from '@/app/seo';
import type { Dictionary, Locale } from '@/app/i18n';
import { Arrow } from './Icons';
import SectionTitle from './SectionTitle';
import ProjectArt from './ProjectArt';

type Props = { title: string; dict: Dictionary['work']; locale: Locale };

export default function ProjectsSection({ title, dict, locale }: Props) {
  return (
    <section
      id="projects"
      className="section projects"
      tabIndex={-1}
      aria-labelledby="projects-title"
    >
      <div className="wrap">
        <SectionTitle id="projects" title={title} />
        <div className="work-list">
          {projectIds.map((id) => {
            const project = projects[id];
            const copy = dict.cases[id];
            const source = sources[project.primary];
            const href = pagePath(locale, id);
            return (
              <article key={id} className="project-card">
                <div className="project-title">
                  <h3>
                    <Link
                      href={href}
                      prefetch={false}
                      aria-label={`${project.title} · ${dict.details}`}
                    >
                      <ProjectArt id={id} />
                      <span translate="no">{project.title}</span>
                    </Link>
                  </h3>
                  <p className="category">{copy.category}</p>
                </div>
                <p className="project-summary">{copy.summary}</p>
                <a
                  className="project-proof"
                  href={source.href}
                  aria-label={`${project.title} ${source.label} · ${dict.sources[project.primary]}`}
                >
                  {source.label}
                  <Arrow direction="external" />
                </a>
                <span className="read-case" aria-hidden="true">
                  <Arrow />
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
