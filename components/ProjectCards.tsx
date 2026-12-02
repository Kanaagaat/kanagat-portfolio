import Link from 'next/link';
import type { Project, UI } from '@/lib/content';
import { localePath, type Locale } from '@/lib/i18n';
import { Visual } from './Visual';

const bg = { cobalt: 'bg-cobalt', tangerine: 'bg-tangerine', lime: 'bg-lime' } as const;

type Props = { project: Project; locale: Locale; labels: UI['projects'] };

function ExternalLinks({ project }: { project: Project }) {
  return project.links.map((l) => (
    <a key={l.href} href={l.href} target="_blank" rel="noopener" className="link-mono" style={{ fontSize: 11.5 }}>
      {l.label} ↗
    </a>
  ));
}

export function LeadProject({ project, locale, labels }: Props) {
  return (
    <article data-reveal className="lead">
      <div className="lead__visual">
        <span className="label">{project.cardVisual.label}</span>
        <Visual visual={project.cardVisual.visual} sizes="(max-width: 760px) 100vw, 680px" />
        <div className="lead__stats">
          {labels.leadStats.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>
      <div className="lead__body">
        <div>
          <span className="label" style={{ color: 'var(--cobalt)', fontSize: 11 }}>
            {labels.leadLabel} · {project.category.toUpperCase()} · {project.context.toUpperCase()}
          </span>
          <h3 className="lead__title">
            {project.title} {project.titleAccent}
          </h3>
        </div>
        <dl className="facts">
          <div>
            <dt>{labels.problem.toUpperCase()}</dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt>{labels.part.toUpperCase()}</dt>
            <dd>{project.part}</dd>
          </div>
          <div>
            <dt>{labels.outcome.toUpperCase()}</dt>
            <dd>{project.outcome}</dd>
          </div>
        </dl>
        <div className="chips">
          {project.tags.map((t) => (
            <span key={t} className="chip" style={{ fontSize: 11 }}>
              {t}
            </span>
          ))}
        </div>
        <div className="row-actions">
          <Link href={localePath(locale, `/projects/${project.slug}`)} className="btn btn--accent btn--sm">
            {labels.viewCaseStudy}
          </Link>
          <ExternalLinks project={project} />
        </div>
      </div>
    </article>
  );
}

export function ProjectCard({ project, locale, labels }: Props) {
  return (
    <article data-reveal id={project.slug} className="pcard">
      <div className={`pcard__visual ${bg[project.accent]}`}>
        <div className="pcard__visual-head">
          <span className="label">{project.cardVisual.label}</span>
          {project.status && <span className="tag tag--card">{project.status}</span>}
        </div>
        <Visual visual={project.cardVisual.visual} sizes="(max-width: 760px) 100vw, 460px" />
      </div>
      <div className="pcard__body">
        <div>
          <span className="label">{project.context.toUpperCase()}</span>
          <h3 className="pcard__title">
            {project.title} {project.titleAccent}
          </h3>
        </div>
        <p className="text">
          <strong>{labels.problem}:</strong> {project.problem}
        </p>
        <p className="text">
          <strong>{labels.part}:</strong> {project.part}
        </p>
        <p className="text">
          <strong>{project.status ? labels.status : labels.result}:</strong> {project.outcome}
        </p>
        <div className="chips">
          {project.tags.map((t) => (
            <span key={t} className="chip chip--sm">
              {t}
            </span>
          ))}
        </div>
        <div className="pcard__footer">
          {project.caseStudy ? (
            <Link
              href={localePath(locale, `/projects/${project.slug}`)}
              className={`link-mono${project.accent === 'tangerine' ? ' link-mono--tangerine' : ''}`}
            >
              {labels.viewProject}
            </Link>
          ) : (
            <span className="note" style={{ fontSize: 11.5 }}>
              {labels.caseStudySoon}
            </span>
          )}
          <ExternalLinks project={project} />
        </div>
      </div>
    </article>
  );
}
