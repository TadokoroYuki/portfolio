import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDictionary, isLocale } from '@/app/i18n';
import { isProject, projectIds, projects, sources } from '@/app/data/evidence';
import { pageMetadata, pagePath } from '@/app/seo';
import { Arrow, PullRequestIcon } from '@/app/components/Icons';
import ProjectArt from '@/app/components/ProjectArt';
import CalendarDate from '@/app/components/CalendarDate';
import CaseDemo from '@/app/components/CaseDemo';

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return projectIds.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isProject(slug)) notFound();
  return pageMetadata(locale, slug);
}

export default async function CaseStudy({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isProject(slug)) notFound();
  const { work } = getDictionary(locale);
  const project = projects[slug];
  const copy = work.cases[slug];
  const primary = sources[project.primary];
  const next = projectIds[(projectIds.indexOf(slug) + 1) % projectIds.length];
  const back = pagePath(locale) + '#projects';

  return (
    <article className="wrap case-study">
      <a className="text-link" href={back}>
        <Arrow direction="left" />
        {work.all}
      </a>
      <header className="case-hero">
        <div>
          <p className="category">
            {copy.category} · <span translate="no">{project.title}</span>
          </p>
          <h1>{copy.heading}</h1>
          <ul className="tags" translate="no">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <div className="case-links">
            <a className="button primary" href={primary.href}>
              <PullRequestIcon />
              {primary.label}
              <Arrow direction="external" />
            </a>
            <a className="text-link" href={project.published}>
              {copy.published}
              <Arrow direction="external" />
            </a>
          </div>
        </div>
        <ProjectArt id={slug} />
      </header>
      <div className="case-body">
        <div className="case-text">
          {(['context', 'change', 'result'] as const).map((key) => (
            <section key={key}>
              <h2>{work[key]}</h2>
              <p>{copy[key]}</p>
            </section>
          ))}
        </div>
        <section id="demo" className="demo" tabIndex={-1} aria-labelledby="demo-title">
          <h2 id="demo-title">{work.demoTitle}</h2>
          <p className="demo-note">{work.demoNote}</p>
          <noscript>
            <p>{work.staticDemo}</p>
          </noscript>
          {slug === 'obsidian-git' ? (
            <CaseDemo id={slug} dict={work.demo.binary} />
          ) : slug === 'mdn' ? (
            <CaseDemo id={slug} dict={work.demo.mdn} />
          ) : (
            <CaseDemo id={slug} dict={work.demo.mealance} />
          )}
        </section>
      </div>
      <section
        id="references"
        className="references"
        tabIndex={-1}
        aria-labelledby="references-title"
      >
        <h2 id="references-title">{work.references}</h2>
        <ul>
          {[project.primary, ...project.related].map((key) => {
            const proof = sources[key];
            return (
              <li key={key}>
                <a href={proof.href}>
                  <span>{work.sources[key]}</span>
                  <span className="date">
                    {work.merged} <CalendarDate date={proof.date} locale={locale} />
                  </span>
                  <span className="proof-link">
                    {proof.label}
                    <Arrow direction="external" />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>
      <div className="case-footer">
        <a href={back} className="text-link">
          <Arrow direction="left" />
          {work.all}
        </a>
        <Link href={pagePath(locale, next)} prefetch={false} className="next-case">
          {work.next} · {projects[next].title} <Arrow />
        </Link>
      </div>
    </article>
  );
}
