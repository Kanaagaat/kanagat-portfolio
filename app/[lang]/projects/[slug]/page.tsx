import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Motion } from '@/components/Motion';
import { Visual } from '@/components/Visual';
import { getContent } from '@/lib/content';
import { hasLocale, localePath, locales, type Locale } from '@/lib/i18n';

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

const caseStudies = (locale: Locale) => getContent(locale).projects.filter((p) => p.caseStudy);

export function generateStaticParams() {
  return locales.flatMap((lang) => caseStudies(lang).map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const project = caseStudies(lang).find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} ${project.titleAccent} — ${getContent(lang).profile.name}`,
    description: project.summary,
    alternates: {
      canonical: localePath(lang, `/projects/${slug}`),
      languages: { en: `/projects/${slug}`, ru: `/ru/projects/${slug}` },
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const { ui, profile } = getContent(lang);
  const t = ui.caseStudy;
  const list = caseStudies(lang);
  const index = list.findIndex((p) => p.slug === slug);
  const project = list[index];
  const cs = project?.caseStudy;
  if (!project || !cs) notFound();
  const next = list[(index + 1) % list.length];

  return (
    <main className="rise" style={{ animationDuration: '420ms' }}>
      <Motion />
      <article>
        <div className="wrap cs-head">
          <Link href={localePath(lang, '/#projects')} className="btn btn--pill-mono">
            {t.allProjects}
          </Link>
          <div className="cs-head__grid">
            <div className="min-0">
              <span className="eyebrow">
                {t.label} · {project.category} · {project.context}
              </span>
              <h1 className="cs-title">
                {project.title}
                <br />
                <span className="hl-cobalt">{project.titleAccent}</span>
              </h1>
              <p className="lede" style={{ marginTop: 20, maxWidth: '50ch' }}>
                {project.summary}
              </p>
              <div className="hero__actions" style={{ marginTop: 24 }}>
                {project.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener" className="btn btn--primary btn--sm">
                    {l.label} ↗
                  </a>
                ))}
                <a href={profile.github} target="_blank" rel="noopener" className="btn btn--ghost btn--sm">
                  {t.githubProfile}
                </a>
              </div>
            </div>
            <dl className="meta min-0">
              {project.meta?.map((m) => (
                <div key={m.label} className={m.highlight ? 'is-hl' : undefined}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="section section--card">
          <div
            className="wrap section__inner grid-auto"
            style={{ ['--min' as string]: '300px', ['--gap' as string]: 'clamp(26px, 3vw, 46px)', paddingBlock: 'clamp(40px, 5vw, 80px)' }}
          >
            <section data-reveal className="min-0">
              <span className="eyebrow" style={{ fontSize: 11 }}>
                {t.problem}
              </span>
              <h2 className="cs-h2">{cs.problemTitle}</h2>
              {cs.problem.map((p) => (
                <p key={p} className="cs-p">
                  {p}
                </p>
              ))}
            </section>
            <section data-reveal className="min-0">
              <span className="eyebrow" style={{ fontSize: 11 }}>
                {t.role}
              </span>
              <h2 className="cs-h2">{cs.roleTitle}</h2>
              <ul className="bullets">
                {cs.role.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <div className="section">
          <div className="wrap section__inner" style={{ paddingBlock: 'clamp(40px, 5vw, 80px)' }}>
            <span className="eyebrow eyebrow--tangerine" style={{ fontSize: 11 }}>
              {t.decisions}
            </span>
            <h2 className="cs-h2 cs-h2--lg">{t.decisionsTitle}</h2>
            <div data-reveal className="grid-auto" style={{ ['--min' as string]: '260px', ['--gap' as string]: 'clamp(18px, 2.2vw, 26px)' }}>
              {cs.decisions.map((d, i) => (
                <div key={d.title} className={`dcard${i === cs.decisions.length - 1 ? ' is-hl' : ''}`}>
                  <span className="label">{d.label}</span>
                  <h3 className="h3">{d.title}</h3>
                  <p>{d.body}</p>
                  {d.note && <p className="note">{d.note}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="section section--card">
          <div className="wrap section__inner" style={{ paddingBlock: 'clamp(40px, 5vw, 80px)' }}>
            <span className="eyebrow eyebrow--tangerine" style={{ fontSize: 11 }}>
              {t.visuals}
            </span>
            <h2 className="cs-h2 cs-h2--lg">{t.visualsTitle}</h2>
            <div className="grid-auto" style={{ ['--min' as string]: '300px', ['--gap' as string]: 'clamp(18px, 2.2vw, 26px)', alignItems: 'start' }}>
              {cs.figures.map((f) => (
                <figure key={f.caption} data-reveal className="figure">
                  <div className="figure__box">
                    <Visual visual={f.visual} sizes="(max-width: 760px) 100vw, 700px" />
                  </div>
                  <figcaption>{f.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        <div className="section">
          <div
            className="wrap section__inner grid-auto"
            style={{ ['--min' as string]: '300px', ['--gap' as string]: 'clamp(26px, 3vw, 46px)', paddingBlock: 'clamp(40px, 5vw, 80px)' }}
          >
            <section data-reveal className="min-0">
              <span className="eyebrow" style={{ fontSize: 11 }}>
                {t.results}
              </span>
              <h2 className="cs-h2">{cs.resultsTitle}</h2>
              {cs.results.map((r) => (
                <p key={r} className="cs-p">
                  {r}
                </p>
              ))}
              <div className="chips" style={{ marginTop: 18 }}>
                {project.tags.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </section>
            <section data-reveal className="min-0">
              <span className="eyebrow" style={{ fontSize: 11 }}>
                {t.next}
              </span>
              <h2 className="cs-h2">
                {next.title} {next.titleAccent}
              </h2>
              <p className="cs-p" style={{ marginBottom: 20 }}>
                {next.summary}
              </p>
              <div className="row-actions">
                <Link href={localePath(lang, `/projects/${next.slug}`)} className="btn btn--accent btn--sm">
                  {t.nextButton}
                </Link>
                <Link href={localePath(lang, '/#projects')} className="link-mono">
                  {t.back}
                </Link>
              </div>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
