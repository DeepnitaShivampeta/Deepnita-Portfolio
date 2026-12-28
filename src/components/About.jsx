import { useInView } from '../hooks/useInView'
import './About.css'

const ABOUT_LEDGER = [
  { index: '01', label: 'Education', value: 'Data Science' },
  { index: '02', label: 'Institution', value: 'HITAM (Third Year)' },
  { index: '03', label: 'Interest', value: 'Data Analytics' },
  { index: '04', label: 'Career Direction', value: 'Data Analyst' },
]

function About() {
  const [sectionRef, isVisible] = useInView()

  return (
    <section id="about" className="about-section">
      <div
        ref={sectionRef}
        className={`about-container ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="atelier-section-meta reveal reveal-up">
          <span>
            <span className="atelier-section-index">01 //</span> ABOUT
          </span>
          <span>PROFILE &amp; DIRECTION</span>
        </div>

        <div className="about-spread">
          <div className="about-narrative reveal reveal-left">
            <h2 className="about-heading">
              About <span className="about-heading-em">Me</span>
            </h2>

            <div className="about-prose">
              <p className="about-lead">
                I am a third-year Data Science student at HITAM, focused on
                Data Analytics and how data helps solve practical, real-world
                problems.
              </p>
              <p className="about-paragraph">
                I enjoy exploring datasets, looking for meaningful patterns, and
                communicating what the numbers actually show. Rather than
                treating analysis as isolated calculations, I like connecting
                observations to clear questions and decisions.
              </p>
              <p className="about-paragraph">
                Right now, I am building my analytical and technical foundation
                through academic coursework and hands-on projects, with the goal
                of starting my career in Data Analytics.
              </p>
            </div>
          </div>

          <aside
            className="about-ledger-wrap reveal reveal-up"
            style={{ '--delay': '120ms' }}
            aria-label="Profile overview"
          >
            <div className="about-ledger-header">
              <span>INDEX // PROFILE SUMMARY</span>
              <span>SPEC. 01</span>
            </div>

            <dl className="about-ledger">
              {ABOUT_LEDGER.map((item, index) => (
                <div
                  key={item.label}
                  className="about-ledger-row reveal reveal-up"
                  style={{ '--delay': `${index * 80 + 160}ms` }}
                >
                  <dt className="about-ledger-key">
                    <span className="about-ledger-num">{item.index}</span>
                    <span>{item.label}</span>
                  </dt>
                  <dd className="about-ledger-val">{item.value}</dd>
                </div>
              ))}
            </dl>

            <p className="about-ledger-footnote">
              Learning through coursework, curiosity, and steady project work.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default About
