import { useInView } from '../hooks/useInView'
import './Experience.css'

const EXPERIENCE_ARCHIVE = [
  {
    index: 'EXP. 01',
    role: 'Student HOD – Data Science',
    organization: 'Student Self Governance (SSG), HITAM',
    duration: 'Academic Year 2026–27',
    isCurrent: true,
    statusLabel: 'Current',
  },
  {
    index: 'EXP. 02',
    role: 'Ex-Student Coordinator',
    organization: 'Student Self Governance (SSG), HITAM',
    duration: 'Academic Year 2025–26',
    isCurrent: false,
    statusLabel: 'Previous',
  },
]

function Experience() {
  const [sectionRef, isVisible] = useInView()

  return (
    <section id="experience" className="experience-section">
      <div
        ref={sectionRef}
        className={`experience-container ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="atelier-section-meta reveal reveal-up">
          <span>
            <span className="atelier-section-index">04 //</span> LEADERSHIP &amp;
            EXPERIENCE
          </span>
          <span>GOVERNANCE ARCHIVE</span>
        </div>

        <div className="experience-header reveal reveal-up">
          <h2 className="experience-heading">
            Leadership &amp;{' '}
            <span className="experience-heading-em">Experience</span>
          </h2>
          <p className="experience-subtitle">
            Academic governance and student leadership positions held within
            Student Self Governance (SSG) at HITAM.
          </p>
        </div>

        <div className="experience-archive">
          {EXPERIENCE_ARCHIVE.map((item, idx) => (
            <article
              key={`${item.index}-${item.role}`}
              className={`experience-entry reveal reveal-up ${
                item.isCurrent ? 'experience-entry-current' : ''
              }`}
              style={{ '--delay': `${idx * 120 + 80}ms` }}
            >
              <div className="experience-timeline-col">
                <span className="experience-marker" aria-hidden="true">
                  <span className="experience-marker-core" />
                </span>

                <div className="experience-meta-col">
                  <span className="experience-index">{item.index}</span>
                  <span className="experience-duration">{item.duration}</span>
                  <span
                    className={`experience-status ${
                      item.isCurrent
                        ? 'experience-status-current'
                        : 'experience-status-previous'
                    }`}
                  >
                    <span
                      className="experience-status-dot"
                      aria-hidden="true"
                    />
                    {item.statusLabel}
                  </span>
                </div>
              </div>

              <div className="experience-detail-col">
                <h3 className="experience-role">{item.role}</h3>
                <p className="experience-org">{item.organization}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
