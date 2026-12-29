import { profile, sources, projects } from '@/app/data/evidence';
import type { Dictionary, Locale } from '@/app/i18n';
import CalendarDate from './CalendarDate';
import SectionTitle from './SectionTitle';
import { Arrow, GitHubIcon } from './Icons';

const milestones = [
  ...Object.values(projects).map(({ title, primary }) => ({ title, source: primary })),
  { title: 'Portfolio', source: 'locales' as const },
].sort((a, b) => sources[b.source].date.localeCompare(sources[a.source].date));

export default function AboutSection({
  title,
  dict,
  locale,
  work,
}: {
  title: string;
  locale: Locale;
  work: Dictionary['work'];
  dict: Dictionary['about'];
}) {
  return (
    <section id="about" className="section about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="wrap">
        <SectionTitle id="about" title={title} />
        <div className="about-columns">
          <div>
            {dict.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="flex flex-wrap items-center gap-x-6">
              <a className="text-link" href={profile}>
                <GitHubIcon className="size-4" />
                {dict.profile}
                <Arrow direction="external" />
              </a>
              <a className="text-link" href={sources.localDate.href}>
                Mealance {sources.localDate.label}
                <Arrow direction="external" />
              </a>
            </div>
          </div>
          <aside id="now" className="milestones" aria-labelledby="now-heading" tabIndex={-1}>
            <h3 id="now-heading">{dict.timeline}</h3>
            <ol>
              {milestones.map(({ title, source }) => {
                const proof = sources[source];
                return (
                  <li key={source}>
                    <a href={proof.href}>
                      <span className="date">
                        <span className="sr-only">
                          {proof.kind === 'pr' ? work.merged : work.committed}{' '}
                        </span>
                        <CalendarDate locale={locale} date={proof.date} />
                      </span>
                      <span>
                        <strong translate="no">{title}</strong>
                        <span className="milestone-detail">{work.sources[source]}</span>
                        <span className="sr-only"> · {proof.label}</span>
                      </span>
                      <Arrow direction="external" />
                    </a>
                  </li>
                );
              })}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
