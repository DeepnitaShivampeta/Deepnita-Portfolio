import { useEffect, useRef, useState } from 'react'
import './TimelineSection.css'

const LEADERSHIP_MILESTONES = [
  {
    id: 'l1',
    year: '2026',
    range: 'AY 2026–27 · CURRENT',
    category: 'Governance · Leadership',
    title: 'Student HOD — Data Science',
    org: 'Student Self Governance (SSG), HITAM',
    description:
      'Leading student-driven governance, academic initiatives, peer representation, and departmental coordination for Data Science at HITAM.',
    isCurrent: true,
  },
  {
    id: 'l2',
    year: '2025',
    range: 'AY 2025–26 · PREVIOUS',
    category: 'Governance · Coordination',
    title: 'Ex-Student Coordinator',
    org: 'Student Self Governance (SSG), HITAM',
    description:
      'Coordinated departmental events, student communication channels, and cross-team activities within Student Self Governance at HITAM.',
  },
  {
    id: 'l3',
    year: '2024',
    range: 'ONGOING · THIRD YEAR',
    category: 'Academic Journey',
    title: 'B.Tech in Data Science',
    org: 'Hyderabad Institute of Technology and Management (HITAM)',
    description:
      'Building strong foundations in statistics, exploratory data analysis, machine learning, SQL, and full-stack analytical applications.',
  },
]

function TimelineSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const itemRefs = useRef([])

  useEffect(() => {
    const nodes = itemRefs.current.filter(Boolean)
    if (nodes.length === 0 || typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          const idx = Number(visible[0].target.dataset.index)
          if (!Number.isNaN(idx)) {
            setActiveIndex(idx)
          }
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.15, 0.4, 0.7],
      }
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const activeMilestone = LEADERSHIP_MILESTONES[activeIndex] || LEADERSHIP_MILESTONES[0]
  const progressPct = ((activeIndex + 1) / LEADERSHIP_MILESTONES.length) * 100

  return (
    <section id="leadership" className="timeline-section">
      <div className="timeline-container">
        <div className="timeline-grid">
          <aside className="timeline-sticky">
            <span className="timeline-eyebrow">02 // LEADERSHIP &amp; JOURNEY</span>
            <h2 className="timeline-heading">Leadership &amp; Governance</h2>

            <div className="timeline-year-display" aria-live="polite">
              <span key={activeMilestone.year} className="timeline-year-num">
                {activeMilestone.year}
              </span>
            </div>

            <div className="timeline-meta-readout">
              <span className="timeline-range">{activeMilestone.range}</span>
              <span className="timeline-step">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(LEADERSHIP_MILESTONES.length).padStart(2, '0')}
              </span>
            </div>

            <div className="timeline-progress-track" aria-hidden="true">
              <div
                className="timeline-progress-fill"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <p className="timeline-note">
              Academic governance, student leadership roles inside SSG HITAM,
              and my Data Science undergraduate journey.
            </p>
          </aside>

          <div className="timeline-track">
            {LEADERSHIP_MILESTONES.map((item, idx) => {
              const isActive = idx === activeIndex
              return (
                <article
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el
                  }}
                  data-index={idx}
                  className={`timeline-card ${isActive ? 'is-active' : ''} ${
                    item.isCurrent ? 'is-current' : ''
                  }`}
                >
                  <div className="timeline-card-top">
                    <span className="timeline-card-cat">{item.category}</span>
                    <span className="timeline-card-date">{item.range}</span>
                  </div>
                  <h3 className="timeline-card-title">{item.title}</h3>
                  <p className="timeline-card-org">{item.org}</p>
                  <p className="timeline-card-desc">{item.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TimelineSection
