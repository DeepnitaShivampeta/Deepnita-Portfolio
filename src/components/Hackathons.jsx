import { useInView } from '../hooks/useInView'
import './Hackathons.css'

const HACKATHON_ARCHIVE = [
  {
    code: 'EVT-01',
    name: 'Hack with AI',
    institution: 'KL University',
    date: 'February 2026',
    type: 'External hackathon',
    isExternal: true,
  },
  {
    code: 'EVT-02',
    name: 'Hackfiniti',
    institution: 'BVRIT College',
    date: 'March 2026',
    type: 'External hackathon',
    isExternal: true,
  },
  {
    code: 'EVT-03',
    name: 'Smart India Hackathon (SIH) 2025',
    institution: 'HITAM',
    date: 'September 2025',
    type: 'Internal college hackathon',
    isExternal: false,
  },
  {
    code: 'EVT-04',
    name: 'Smart India Hackathon (SIH) 2026',
    institution: 'HITAM',
    date: 'September 2026',
    type: 'Internal college hackathon',
    isExternal: false,
  },
]

function Hackathons() {
  const [sectionRef, isVisible] = useInView()

  return (
    <section id="hackathons" className="hackathons-section">
      <div
        ref={sectionRef}
        className={`hackathons-container ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="atelier-section-meta reveal reveal-up">
          <span>
            <span className="atelier-section-index">05 //</span> HACKATHONS &amp;
            PROJECTS
          </span>
          <span>EVENT ARCHIVE</span>
        </div>

        <div className="hackathons-header reveal reveal-up">
          <h2 className="hackathons-heading">
            Hackathons &amp;{' '}
            <span className="hackathons-heading-em">Events</span>
          </h2>
          <p className="hackathons-subtitle">
            Chronological log of inter-collegiate and internal college
            hackathon participations.
          </p>
        </div>

        <div className="hackathons-archive-grid">
          {HACKATHON_ARCHIVE.map((event, idx) => (
            <article
              key={event.code}
              className="hackathon-entry reveal reveal-up"
              style={{ '--delay': `${idx * 90 + 80}ms` }}
            >
              <div className="hackathon-entry-top">
                <span className="hackathon-code">{event.code}</span>
                <span
                  className={`hackathon-type-tag ${
                    event.isExternal
                      ? 'hackathon-type-external'
                      : 'hackathon-type-internal'
                  }`}
                >
                  {event.type}
                </span>
              </div>

              <h3 className="hackathon-title">{event.name}</h3>

              <dl className="hackathon-specs">
                <div className="hackathon-spec-row">
                  <dt className="hackathon-spec-key">INSTITUTION</dt>
                  <dd className="hackathon-spec-val">{event.institution}</dd>
                </div>
                <div className="hackathon-spec-row">
                  <dt className="hackathon-spec-key">DATE</dt>
                  <dd className="hackathon-spec-val">{event.date}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hackathons
