import { useState } from 'react'
import './ParticipationSection.css'

const EVENTS = [
  {
    code: 'EVT-01',
    name: 'Hack with AI',
    institution: 'KL University',
    date: 'February 2026',
    scope: 'external',
    scopeLabel: 'External Hackathon',
    description:
      'Built and pitched AI/ML workflows under tight time constraints alongside peers across multiple colleges.',
  },
  {
    code: 'EVT-02',
    name: 'Hackfiniti',
    institution: 'BVRIT College',
    date: 'March 2026',
    scope: 'external',
    scopeLabel: 'External Hackathon',
    description:
      'Competed in an inter-collegiate hackathon focused on rapid problem solving, teamwork, and presenting data-backed solutions.',
  },
  {
    code: 'EVT-03',
    name: 'Smart India Hackathon (SIH) 2026',
    institution: 'HITAM',
    date: 'September 2026',
    scope: 'internal',
    scopeLabel: 'Internal Hackathon',
    description:
      'Collaborated in the internal college SIH edition, translating real-world problem statements into structured analytical prototypes.',
  },
  {
    code: 'EVT-04',
    name: 'Smart India Hackathon (SIH) 2025',
    institution: 'HITAM',
    date: 'September 2025',
    scope: 'internal',
    scopeLabel: 'Internal Hackathon',
    description:
      'Participated in the internal SIH selection round, deepening hands-on experience in team ideation and solution scoping.',
  },
]

const FILTERS = [
  { id: 'all', label: 'All (4)' },
  { id: 'external', label: 'External (2)' },
  { id: 'internal', label: 'Internal (2)' },
]

function ParticipationSection() {
  const [filter, setFilter] = useState('all')
  const visibleEvents =
    filter === 'all' ? EVENTS : EVENTS.filter((ev) => ev.scope === filter)

  return (
    <section id="participation" className="participation-section">
      <div className="participation-container">
        <div className="participation-header">
          <div className="participation-heading-block">
            <span className="participation-eyebrow">
              03 // HACKATHONS &amp; PARTICIPATION
            </span>
            <h2 className="participation-heading">
              Competitions &amp; Participation
            </h2>
            <p className="participation-subtitle">
              Inter-collegiate and internal college hackathons where I built and
              pitched rapid data &amp; AI prototypes.
            </p>
          </div>

          <div
            className="participation-filters"
            role="tablist"
            aria-label="Filter competitions by scope"
          >
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                className={`participation-filter-btn ${
                  filter === item.id ? 'is-active' : ''
                }`}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="participation-grid">
          {visibleEvents.map((ev) => (
            <article
              key={ev.code}
              className={`participation-card scope-${ev.scope}`}
            >
              <div className="participation-card-top">
                <span className="participation-code">{ev.code}</span>
                <span className={`participation-badge badge-${ev.scope}`}>
                  {ev.scopeLabel}
                </span>
              </div>

              <h3 className="participation-card-title">{ev.name}</h3>
              <p className="participation-card-desc">{ev.description}</p>

              <dl className="participation-meta">
                <div>
                  <dt>Institution</dt>
                  <dd>{ev.institution}</dd>
                </div>
                <div>
                  <dt>Date</dt>
                  <dd>{ev.date}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ParticipationSection
