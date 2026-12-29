import { pagePath } from '@/app/seo';
import { sources } from '@/app/data/evidence';
import { apiDesignRoadmapUrl, tracks, skillMapUpdatedOn, type Skill } from '@/app/data/skill-map';
import type { Dictionary, Locale, SkillsDict } from '@/app/i18n/types';
import CalendarDate from './CalendarDate';
import { EvidenceFilter, TrackLink, TrackSummary } from './SkillControls';
import SectionTitle from './SectionTitle';
import { Arrow } from './Icons';

type Props = { locale: Locale; title: string; dict: SkillsDict; work: Dictionary['work'] };

function TopicRow({
  topic,
  dict,
  work,
  locale,
}: Pick<Props, 'locale' | 'dict' | 'work'> & { topic: Skill }) {
  const text = dict.topics[topic.id];
  const proof = topic.status === 'publicWork' ? sources[topic.source] : undefined;
  return (
    <li className="topic" data-status={topic.status} data-topic={topic.id}>
      <span className="topic-state">{dict.status[topic.status]}</span>
      <div className="topic-copy">
        <h4>{text.title}</h4>
        <p>{text.detail}</p>
        {'demo' in topic && (
          <a href={pagePath(locale, topic.demo) + '#demo'} className="text-link demo-link">
            {work.demoTitle}
            <span className="sr-only"> · {text.title}</span>
            <Arrow />
          </a>
        )}
      </div>
      {proof && (
        <a className="proof" href={proof.href}>
          <span className="sr-only">{text.title} · </span>
          <span className="proof-link">
            {proof.label} <Arrow direction="external" />
          </span>
          <span className="proof-date">
            <span className="sr-only">{proof.kind === 'pr' ? work.merged : work.committed} </span>
            <CalendarDate date={proof.date} locale={locale} />
          </span>
        </a>
      )}
    </li>
  );
}

export default function SkillsSection({ title, dict, work, locale }: Props) {
  return (
    <section id="skills" className="section skills" tabIndex={-1} aria-labelledby="skills-title">
      <div className="wrap">
        <div className="heading-row">
          <SectionTitle id="skills" title={title} />
          <span className="date">
            {dict.updated} <CalendarDate date={skillMapUpdatedOn} locale={locale} />
          </span>
        </div>
        <div className="skill-layout">
          <div className="map-guide">
            <p>{dict.intro}</p>
            <ul className="track-index">
              {tracks.map(({ id }) => (
                <li key={id}>
                  <TrackLink target={'skills-' + id}>
                    {dict.tracks[id]} <Arrow direction="down" />
                  </TrackLink>
                </li>
              ))}
            </ul>
            <p className="reading-note">{dict.note}</p>
            <a href={apiDesignRoadmapUrl} className="text-link">
              {dict.roadmap} <Arrow direction="external" />
            </a>
          </div>
          <div className="map-groups">
            <EvidenceFilter label={dict.evidenceOnly} />
            {tracks.map(({ id, topics }) => {
              const count = topics.filter((topic) => topic.status === 'publicWork').length;
              return (
                <details
                  className="track"
                  id={'skills-' + id}
                  tabIndex={-1}
                  key={id}
                  open={id === 'api'}
                  data-track={id}
                >
                  <TrackSummary>
                    <h3>{dict.tracks[id]}</h3>
                    <span>{dict.proofCount.replace('{count}', String(count))}</span>
                    <span className="expand" aria-hidden="true" />
                  </TrackSummary>
                  <ul>
                    {topics.map((topic) => (
                      <TopicRow
                        key={topic.id}
                        topic={topic}
                        dict={dict}
                        work={work}
                        locale={locale}
                      />
                    ))}
                  </ul>
                </details>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
