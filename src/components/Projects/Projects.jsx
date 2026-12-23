import { useMemo, useState } from 'react'
import './Projects.css'
import { projects } from '../../data/portfolio'
import { ArrowIcon, GithubIcon } from '../Icons'

const FILTERS = ['All', 'Backend', 'Full Stack', 'Frontend', 'Websites', 'Personal']
const POINTS_PREVIEW = 3 // bullets shown before "Show more"
const INITIAL_COUNT = 6 // cards shown before "Show all projects"

function Projects() {
  const [filter, setFilter] = useState('All')
  const [showAll, setShowAll] = useState(false)
  const [expanded, setExpanded] = useState(() => new Set())

  const toggleExpanded = (name) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(name)) next.delete(name)
      else next.add(name)
      return next
    })

  const renderPoints = (project) => {
    const points = project.points || []
    if (!points.length) return null
    // Spotlight cards span the full row and lay points out in two columns, so
    // they preview an even number of points.
    const preview = project.spotlight ? POINTS_PREVIEW + 1 : POINTS_PREVIEW
    const isOpen = expanded.has(project.name)
    const hidden = points.length - preview
    const shown = isOpen || hidden <= 0 ? points : points.slice(0, preview)

    return (
      <>
        <ul className="project-points">
          {shown.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        {hidden > 0 && (
          <button
            type="button"
            className="points-toggle"
            aria-expanded={isOpen}
            onClick={() => toggleExpanded(project.name)}
          >
            {isOpen ? 'Show less' : `Show ${hidden} more`}
            <ArrowIcon width={14} height={14} className={isOpen ? 'up' : 'down'} />
          </button>
        )}
      </>
    )
  }

  const filtered = useMemo(
    () =>
      filter === 'All'
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter]
  )
  const visible = showAll ? filtered : filtered.slice(0, INITIAL_COUNT)
  const remaining = filtered.length - visible.length

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-eyebrow">Portfolio</span>
          <h2 className="section-title">
            Selected <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Production platforms, client websites, and personal builds — a mix of
            backend architecture, admin panels, and frontend work.
          </p>
        </div>

        <div className="filters reveal" role="tablist" aria-label="Project filters">
          {FILTERS.map((item) => {
            const count =
              item === 'All'
                ? projects.length
                : projects.filter((p) => p.category === item).length
            return (
              <button
                key={item}
                role="tab"
                aria-selected={filter === item}
                className={`filter${filter === item ? ' active' : ''}`}
                onClick={() => {
                  setFilter(item)
                  setShowAll(false)
                }}
              >
                {item}
                <span className="filter-count">{count}</span>
              </button>
            )
          })}
        </div>

        <div className="project-grid">
          {visible.map((project) => (
            <article
              key={project.name}
              className={`card project-card reveal${
                project.featured ? ' featured' : ''
              }${project.spotlight ? ' spotlight' : ''}`}
            >
              <div className="project-top">
                <div className="project-titles">
                  <h3 className="project-name">
                    {project.name}
                    {project.featured && (
                      <span className="featured-tag">Featured</span>
                    )}
                  </h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                    aria-label={`${project.name} on GitHub`}
                  >
                    <GithubIcon width={16} height={16} />
                  </a>
                )}
              </div>

              <div className="project-meta">
                <span className="role-tag">{project.role}</span>
                <span className="org-tag">{project.org}</span>
              </div>

              {project.metrics?.length > 0 && (
                <dl className="project-metrics">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="metric">
                      <dt className="gradient-text">{metric.value}</dt>
                      <dd>{metric.label}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <p className="project-desc">{project.description}</p>

              {renderPoints(project)}

              <div className="project-stack">
                {project.stack.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {(remaining > 0 || (showAll && filtered.length > INITIAL_COUNT)) && (
          <div className="projects-more">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                if (showAll) document.getElementById('projects')?.scrollIntoView()
                setShowAll((v) => !v)
              }}
            >
              {showAll ? 'Show fewer projects' : `Show all projects (${remaining} more)`}
            </button>
          </div>
        )}

        <div className="projects-cta reveal">
          <p>Want to see the code behind the personal builds?</p>
          <a
            href="https://github.com/Huzaifa-coder01"
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            <GithubIcon width={17} height={17} /> Visit My GitHub <ArrowIcon width={16} height={16} />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects
