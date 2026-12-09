import {
  aiWorkflow,
  earlyCareer,
  education,
  jobs,
  leadership,
  profile,
  projects,
  skills,
  summary,
} from '../data/cv'
import { Html } from './Html'

interface NormalViewProps {
  onEnterConsole: () => void
}

export function NormalView({ onEnterConsole }: NormalViewProps) {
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
        <h2>Experiencia</h2>
        {jobs.map((job) => (
          <div className="job" key={job.id}>
            <div className="jobhead">
              <div>
                <span className="jobtitle">{job.title}</span> <span className="jobsub">— {job.subtitle}</span>
              </div>
              <div className="when">{job.when}</div>
            </div>
            <p className="blurb dim">{job.blurb}</p>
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
                <summary>ver más detalle técnico</summary>
                <div className="inner">{job.moreDetail}</div>
              </details>
            )}
          </div>
        ))}

        <details className="more" style={{ marginTop: 4 }}>
          <summary>ver inicios de carrera (2004 — 2015)</summary>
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
        <h2>Proyectos técnicos destacados</h2>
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
        <h2>Stack técnico</h2>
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
        <h2>Formación &amp; idiomas</h2>
        <div className="job" style={{ marginBottom: 0 }}>
          <ul style={{ marginTop: 0 }}>
            {education.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="cta-console no-print">
        <p>¿Te gusta explorar? Hay una versión navegable por línea de comandos, con el mismo contenido.</p>
        <button className="btn primary" onClick={onEnterConsole}>
          ▸ entrar al modo consola
        </button>
      </div>

      <footer className="fsig no-print">construido con React + Claude Code · tema actual guardado en este navegador</footer>
    </div>
  )
}
