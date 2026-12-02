import { useState } from 'react'
import type { Project } from '../data'
import './ProjectCard.css'

export function ProjectCard({ project }: { project: Project }) {
  const [active, setActive] = useState(0)
  const shot = project.images[active]

  return (
    <article className="card glass project">
      <div className="project-media">
        <img className="project-shot" src={shot.src} alt={shot.alt} width={1400} height={658} loading="lazy" decoding="async" />
        {project.images.length > 1 && (
          <div className="project-thumbs" role="group" aria-label="Captures d’écran">
            {project.images.map((im, i) => (
              <button key={im.src} type="button" className={`project-thumb${i === active ? ' on' : ''}`} aria-pressed={i === active} onClick={() => setActive(i)}>
                {im.caption}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="project-body">
        <h3>{project.name}</h3>
        <p className="project-tagline">{project.tagline}</p>
        <p>{project.description}</p>
        <ul className="project-points">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        {project.stack.length > 0 && (
          <div className="chips">
            {project.stack.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
        )}
        {(project.demo || project.repo) && (
          <div className="project-links">
            {project.demo && (
              <a className="btn primary" href={project.demo} target="_blank" rel="noreferrer">
                Voir la démo ↗
              </a>
            )}
            {project.repo && (
              <a className="btn ghost" href={project.repo} target="_blank" rel="noreferrer">
                Code source ↗
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}