import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AgentButton } from '@/components/AgentButton';
import { CopyEmail } from '@/components/CopyEmail';
import { Motion } from '@/components/Motion';
import { LeadProject, ProjectCard } from '@/components/ProjectCards';
import { getContent } from '@/lib/content';
import { agentEnabled } from '@/lib/flags';
import { hasLocale, localePath } from '@/lib/i18n';

const starColor = { cobalt: 'var(--cobalt)', tangerine: 'var(--tangerine)', lime: 'var(--lime)', ink: 'var(--ink)' };

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { profile, projects, skills, experience, education, ui } = getContent(lang);
  const [lead, ...rest] = projects;
  const href = (path: string) => localePath(lang, path);

  return (
    <main id="top">
      <Motion />

      <section className="wrap hero">
        <div className="min-0">
          <div className="badge rise">
            <span className="star">*</span>
            <span>{ui.hero.badge}</span>
          </div>
          <h1 className="h1 rise" style={{ animationDelay: '60ms' }}>
            {ui.hero.lines[0]}
            <br />
            <span className="hl-cobalt">{ui.hero.lines[1]}</span>
            <br />
            <span className="hl-under">{ui.hero.lines[2]}</span>
          </h1>
          <p className="lede rise" style={{ animationDelay: '130ms' }}>
            {ui.hero.intro[0]}
            <strong style={{ color: 'var(--ink)' }}>{profile.name}</strong>
            {ui.hero.intro[1]}
            <Link href={href('/projects/aura-social-map')}>{ui.hero.intro[2]}</Link>
            {ui.hero.intro[3]}
          </p>
          <div className="hero__actions rise" style={{ animationDelay: '200ms' }}>
            <Link href={href('/#projects')} className="btn btn--primary">
              {ui.hero.explore}
            </Link>
          </div>
          <div className="hero__links rise" style={{ animationDelay: '260ms' }}>
            <a href={profile.github} target="_blank" rel="noopener" className="link-mono">
              GITHUB ↗
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener" className="link-mono">
              LINKEDIN ↗
            </a>
            <a href={profile.kaggle} target="_blank" rel="noopener" className="link-mono">
              KAGGLE ↗
            </a>
            <a href={`mailto:${profile.email}`} className="link-mono">
              {ui.hero.email}
            </a>
          </div>
        </div>

        <div className="min-0 hero__art">
          <div className="portrait rise" style={{ animationDelay: '120ms' }}>
            <div data-orbit className="portrait__ring portrait__ring--a">
              <span>*</span>
            </div>
            <div data-orbit className="portrait__ring portrait__ring--b">
              <span />
            </div>
            <div className="portrait__shadow" />
            <div className="portrait__frame">
              <Image
                src="/images/kanagat-nfactorial.jpg"
                alt={ui.hero.photoAlt}
                fill
                preload
                loading="eager"
                sizes="(max-width: 760px) 90vw, 410px"
              />
            </div>
            <div className="sticker sticker--tl">{ui.hero.stickerSchool}</div>
            <div className="sticker sticker--br">{ui.hero.stickerDegree}</div>
            <Link href={href('/#contact')} className="note-card">
              <b>{ui.hero.currentlyLabel}</b>
              {ui.hero.currently}
            </Link>
          </div>
        </div>
      </section>

      <section id="projects" className="section section--card">
        <div className="wrap section__inner">
          <div data-reveal className="section-head">
            <div className="min-0">
              <span className="eyebrow">{ui.projects.eyebrow}</span>
              <h2 className="h2" style={{ maxWidth: '20ch' }}>
                {ui.projects.title}
              </h2>
            </div>
            <p>{ui.projects.lede}</p>
          </div>

          <LeadProject project={lead} locale={lang} labels={ui.projects} />

          <div className="grid-auto" style={{ ['--min' as string]: '310px', marginTop: 'clamp(20px, 2.4vw, 30px)' }}>
            {rest.map((p) => (
              <ProjectCard key={p.slug} project={p} locale={lang} labels={ui.projects} />
            ))}
            <article data-reveal className="pcard pcard--more">
              <span className="star">*</span>
              <h3 className="pcard__title" style={{ margin: 0 }}>
                {ui.projects.moreTitle}
              </h3>
              <p className="text">
                {ui.projects.moreText}
                {agentEnabled && ` ${ui.projects.moreAsk}`}
              </p>
              <div className="row-actions">
                <a href={profile.github} target="_blank" rel="noopener" className="btn btn--primary btn--sm">
                  GitHub ↗
                </a>
                {agentEnabled && <AgentButton className="link-mono">{ui.projects.askAgent}</AgentButton>}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="wrap section__inner">
          <div className="grid-auto" style={{ ['--min' as string]: '320px', ['--gap' as string]: 'clamp(30px, 4vw, 60px)' }}>
            <div data-reveal className="min-0">
              <span className="eyebrow eyebrow--tangerine">{ui.about.eyebrow}</span>
              <h2 className="h2" style={{ margin: '12px 0 22px', maxWidth: '18ch' }}>
                {ui.about.title[0]}
                <em style={{ fontStyle: 'normal', color: 'var(--cobalt)' }}>{ui.about.title[1]}</em>
                {ui.about.title[2]}
              </h2>
              {ui.about.paragraphs.map((p, i) => (
                <p key={i} className="body" style={i === ui.about.paragraphs.length - 1 ? { marginBottom: 0 } : undefined}>
                  {p}
                </p>
              ))}
            </div>
            <div data-reveal className="min-0 about-cards">
              <div
                className="fcard"
                style={{ background: 'var(--cobalt)', color: '#fff', boxShadow: '4px 4px 0 var(--ink)', transform: 'rotate(-1.2deg)' }}
              >
                <span className="label" style={{ color: '#fff' }}>
                  {ui.about.focusLabel}
                </span>
                <p>{ui.about.focus}</p>
              </div>
              <div className="fcard" style={{ background: 'var(--card)', boxShadow: '4px 4px 0 var(--tangerine)', transform: 'rotate(1deg)' }}>
                <span className="label">{ui.about.offScreenLabel}</span>
                <p>{profile.offScreen}</p>
              </div>
              <div className="fcard" style={{ background: 'var(--lime)', boxShadow: '4px 4px 0 var(--ink)', transform: 'rotate(.8deg)' }}>
                <span className="label" style={{ color: 'var(--ink)' }}>
                  {ui.about.driveLabel}
                </span>
                <p>{ui.about.drive}</p>
              </div>
              <div className="fcard" style={{ borderStyle: 'dashed', transform: 'rotate(-.6deg)' }}>
                <span className="label">{ui.about.languagesLabel}</span>
                <p>{profile.languages}</p>
              </div>
            </div>
          </div>

          <div data-reveal className="gallery">
            <figure className="polaroid">
              <div className="polaroid__img">
                <Image src="/images/sunset.jpg" alt={ui.about.sunsetAlt} width={1280} height={960} sizes="(max-width: 700px) 100vw, 64vw" />
              </div>
              <figcaption>{ui.about.sunsetCaption}</figcaption>
            </figure>
            <figure className="polaroid">
              <div className="polaroid__img">
                <Image src="/images/mountains.jpg" alt={ui.about.mountainsAlt} width={960} height={1280} sizes="(max-width: 700px) 100vw, 36vw" />
              </div>
              <figcaption>{ui.about.mountainsCaption}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="skills" className="section section--card">
        <div className="wrap section__inner">
          <div data-reveal style={{ marginBottom: 'clamp(26px, 3vw, 44px)' }}>
            <span className="eyebrow">{ui.skills.eyebrow}</span>
            <h2 className="h2">{ui.skills.title}</h2>
          </div>
          <div data-reveal className="grid-auto" style={{ ['--min' as string]: '360px', ['--gap' as string]: 'clamp(18px, 2.2vw, 26px)' }}>
            {skills.map((s) => (
              <div key={s.title} className="skill">
                <div className="skill__head">
                  <span className="star" style={{ color: starColor[s.star] }}>
                    *
                  </span>
                  <h3>{s.title}</h3>
                </div>
                <div className="chips">
                  {s.items.map((i) => (
                    <span key={i} className="chip">
                      {i}
                    </span>
                  ))}
                </div>
                <p>
                  {ui.skills.shownIn}{' '}
                  {s.shownIn.map((x, idx) => (
                    <span key={x.text}>
                      {idx > 0 && ', '}
                      {x.slug ? (
                        <Link href={href(`/projects/${x.slug}`)} className="link-inline">
                          {x.text}
                        </Link>
                      ) : (
                        <strong style={{ color: 'var(--ink)' }}>{x.text}</strong>
                      )}
                    </span>
                  ))}
                  .
                </p>
              </div>
            ))}
          </div>
          <p data-reveal className="note" style={{ marginTop: 22, maxWidth: '70ch' }}>
            {ui.skills.note}
          </p>
        </div>
      </section>

      <section id="experience" className="section">
        <div
          className="wrap section__inner grid-auto"
          style={{ ['--min' as string]: '300px', ['--gap' as string]: 'clamp(30px, 4vw, 58px)' }}
        >
          <div data-reveal className="min-0">
            <span className="eyebrow eyebrow--tangerine">{ui.experience.eyebrow}</span>
            <h2 className="h2" style={{ fontSize: 'clamp(29px, 3.6vw, 46px)', margin: '12px 0 26px' }}>
              {ui.experience.title}
            </h2>
            <ol className="timeline">
              {experience.map((e) => (
                <li key={e.title}>
                  <span className="label" style={{ fontSize: 11, letterSpacing: '.08em' }}>
                    {e.dates}
                  </span>
                  <h3>{e.slug ? <Link href={href(`/projects/${e.slug}`)}>{e.title}</Link> : e.title}</h3>
                  <ul>
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
          <div data-reveal className="min-0">
            <span className="eyebrow">{ui.experience.educationEyebrow}</span>
            <h2 className="h2" style={{ fontSize: 'clamp(29px, 3.6vw, 46px)', margin: '12px 0 26px' }}>
              {ui.experience.educationTitle}
            </h2>
            <div className="edu">
              <span className="label" style={{ fontSize: 11, letterSpacing: '.08em' }}>
                {education.dates}
              </span>
              <h3>{education.school}</h3>
              <p style={{ margin: '0 0 18px', fontSize: 16.5, lineHeight: 1.5, color: 'var(--ink-2)' }}>{education.degree}</p>
              <span className="label" style={{ display: 'block', marginBottom: 9 }}>
                {ui.experience.coursework}
              </span>
              <div className="chips">
                {education.coursework.map((c) => (
                  <span key={c} className="chip chip--paper">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div data-orbit className="contact__ring">
          <span />
        </div>
        <div className="wrap contact__inner">
          <span data-reveal className="star" style={{ fontSize: 40, color: 'var(--lime)', marginBottom: 10 }}>
            *
          </span>
          <h2 data-reveal>{ui.contact.title}</h2>
          <p data-reveal className="contact__lede">
            {ui.contact.lede}
          </p>
          <div data-reveal style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14, marginTop: 32 }}>
            <a href={`mailto:${profile.email}`} className="btn btn--accent">
              {ui.contact.emailMe}
            </a>
            <CopyEmail email={profile.email} labels={ui.contact} />
          </div>
          <div data-reveal className="contact__links">
            <a href={profile.github} target="_blank" rel="noopener">
              GITHUB ↗
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener">
              LINKEDIN ↗
            </a>
            <a href={profile.kaggle} target="_blank" rel="noopener">
              KAGGLE ↗
            </a>
            {agentEnabled && <AgentButton>{ui.contact.askAgent}</AgentButton>}
          </div>
        </div>
      </section>
    </main>
  );
}
