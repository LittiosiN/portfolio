import { useMemo } from 'react'
import { getCvData } from '../data/cv'
import type { Language } from '../language/language'
import { getUiStrings } from '../language/uiStrings'
import { Html } from './Html'

interface NormalViewProps {
  language: Language
  onEnterConsole: () => void
}

export function NormalView({ language, onEnterConsole }: NormalViewProps) {
  const cv = useMemo(() => getCvData(language), [language])
  const ui = useMemo(() => getUiStrings(language), [language])
  const { profile, summary, jobs, earlyCareer, projects, aiWorkflow, leadership, skills, education } = cv

  return (
    <div className="normal-view">
      <div className="hero">
        <h1>{profile.name}</h1>
        <div className="role">{profile.role}</div>
        <div className="loc">{profile.location}</div>
        <div className="links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>

      <Html as="div" className="summary" html={summary} />

      <section className="block">
        <h2>{ui.experience}</h2>
        {jobs.map((job) => (
          <div className="job" key={job.id}>
            <div className="jobhead">
              <div>
                <span className="jobtitle">{job.title}</span> <span className="jobsub">— {job.subtitle}</span>
              </div>
              <div className="when">{job.when}</div>
            </div>
            <Html as="p" className="blurb dim" html={job.blurb} />
            <ul>
              {job.bullets.map((bullet, i) => (
                <Html as="li" key={i} html={bullet} />
              ))}
            </ul>
            <div className="tags">
              {job.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            {job.moreDetail && (
              <details className="more">
                <summary>{ui.seeMoreDetail}</summary>
                <Html as="div" className="inner" html={job.moreDetail} />
              </details>
            )}
          </div>
        ))}

        <details className="more" style={{ marginTop: 4 }}>
          <summary>{ui.seeEarlyCareer}</summary>
          <div className="inner">
            {earlyCareer.map((item) => (
              <div className="early-item" key={item.when}>
                <span className="when">{item.when}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </details>
      </section>

      <section className="block">
        <h2>{ui.featuredProjects}</h2>
        <div className="projgrid">
          {projects.map((project) => (
            <div className="card" key={project.id}>
              <h3>{project.name}</h3>
              <p>{project.subtitle}</p>
              <ul className="checks">
                {project.checks.map((check, i) => (
                  <Html as="li" key={i} html={check} />
                ))}
              </ul>
              {project.note && <p className="dim note">{project.note}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="block">
        <h2>{aiWorkflow.heading}</h2>
        <div className="job" style={{ marginBottom: 0 }}>
          <ul style={{ marginTop: 0 }}>
            {aiWorkflow.bullets.map((bullet, i) => (
              <Html as="li" key={i} html={bullet} />
            ))}
          </ul>
        </div>
      </section>

      <section className="block">
        <h2>{leadership.heading}</h2>
        <div className="job" style={{ marginBottom: 0 }}>
          <ul style={{ marginTop: 0 }}>
            {leadership.bullets.map((bullet, i) => (
              <Html as="li" key={i} html={bullet} />
            ))}
          </ul>
        </div>
      </section>

      <section className="block">
        <h2>{ui.techStack}</h2>
        <div className="skillsgrid">
          {Object.entries(skills).map(([group, items]) => (
            <div className="skillcol" key={group}>
              <h4>{group}</h4>
              <div className="tags">
                {items.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="block">
        <h2>{ui.educationLanguages}</h2>
        <div className="job" style={{ marginBottom: 0 }}>
          <ul style={{ marginTop: 0 }}>
            {education.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="cta-console no-print">
        <p>{ui.consoleCta}</p>
        <button className="btn primary" onClick={onEnterConsole}>
          {ui.consoleCtaButton}
        </button>
      </div>

      <footer className="fsig no-print">{ui.footer}</footer>
    </div>
  )
}
