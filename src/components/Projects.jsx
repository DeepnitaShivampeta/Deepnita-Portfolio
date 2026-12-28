import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import './Projects.css'

const CASE_STUDY = {
  title: 'Smart Disease Outbreak Prediction & Monitoring System',
  overview:
    'A Data Science project focused on disease outbreak monitoring and prediction using historical disease information and relevant environmental factors.',
  objectives: [
    'Analyze historical disease patterns alongside environmental variables.',
    'Surface clear monitoring views inside a structured Streamlit interface.',
    'Prepare modular data workflows for outbreak risk prediction as integration continues.',
  ],
  techStack: ['Python', 'Streamlit', 'Pandas', 'NumPy', 'Scikit-learn'],
  statusItems: [
    {
      task: 'Streamlit dashboard UI',
      state: 'Completed',
      statusClass: 'status-completed',
    },
    {
      task: 'Initial project structure',
      state: 'Completed',
      statusClass: 'status-completed',
    },
    {
      task: 'Machine Learning pipeline integration',
      state: 'In Progress',
      statusClass: 'status-in-progress',
    },
    {
      task: 'Backend integration',
      state: 'Pending',
      statusClass: 'status-pending',
    },
  ],
}

const PREVIEW_TABS = [
  { id: 'trends', label: 'Trend View' },
  { id: 'indicators', label: 'Risk Indicators' },
  { id: 'geo', label: 'Geo Surveillance' },
]

const ILLUSTRATIVE_INDICATORS = [
  {
    code: 'IND-01',
    name: 'Historical Trend Index',
    dimension: 'Temporal Disease Pattern',
    state: 'Baseline Concept',
    tone: 'tone-neutral',
  },
  {
    code: 'IND-02',
    name: 'Environmental Driver Signal',
    dimension: 'Temperature & Humidity Factors',
    state: 'Watch Concept',
    tone: 'tone-vermilion',
  },
  {
    code: 'IND-03',
    name: 'Regional Risk Tier',
    dimension: 'Composite Monitoring Flag',
    state: 'Illustrative Tier',
    tone: 'tone-chartreuse',
  },
]

function Projects() {
  const [sectionRef, isVisible] = useInView()
  const [activeView, setActiveView] = useState('trends')

  return (
    <section id="projects" className="projects-section">
      <div
        ref={sectionRef}
        className={`projects-container ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="atelier-section-meta reveal reveal-up">
          <span>
            <span className="atelier-section-index">03 //</span> FEATURED CASE
            STUDY
          </span>
          <span>STATUS: IN DEVELOPMENT</span>
        </div>

        <div className="project-case-header reveal reveal-up">
          <div className="project-case-title-block">
            <span className="project-case-code">CASE STUDY 01</span>
            <h2 className="project-case-title">{CASE_STUDY.title}</h2>
          </div>

          <span className="project-status-pill">
            <span className="project-status-pill-dot" aria-hidden="true" />
            IN DEVELOPMENT
          </span>
        </div>

        <div className="project-case-grid">
          <div
            className="project-narrative reveal reveal-left"
            style={{ '--delay': '80ms' }}
          >
            <div className="project-block">
              <h3 className="project-block-heading">
                <span className="project-block-num">01</span>
                <span>Project Overview</span>
              </h3>
              <p className="project-overview-text">{CASE_STUDY.overview}</p>
            </div>

            <div className="project-block">
              <h3 className="project-block-heading">
                <span className="project-block-num">02</span>
                <span>Objectives</span>
              </h3>
              <ul className="project-objectives">
                {CASE_STUDY.objectives.map((goal) => (
                  <li key={goal} className="project-objective-item">
                    <span
                      className="project-objective-tick"
                      aria-hidden="true"
                    />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="project-block">
              <h3 className="project-block-heading">
                <span className="project-block-num">03</span>
                <span>Technology Stack</span>
              </h3>
              <ul className="project-tech-list">
                {CASE_STUDY.techStack.map((tech) => (
                  <li key={tech} className="project-tech-item">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="project-block project-block-last">
              <h3 className="project-block-heading">
                <span className="project-block-num">04</span>
                <span>Development Status</span>
              </h3>
              <ul className="project-status-ledger">
                {CASE_STUDY.statusItems.map((item) => (
                  <li key={item.task} className="project-status-row">
                    <span className="project-status-task">{item.task}</span>
                    <span className={`project-status-state ${item.statusClass}`}>
                      <span
                        className="project-status-state-dot"
                        aria-hidden="true"
                      />
                      {item.state}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className="project-preview-col reveal reveal-scale"
            style={{ '--delay': '140ms' }}
          >
            <div className="project-preview-frame">
              <div className="project-preview-topbar">
                <div className="project-preview-id">
                  <span className="project-preview-dot" aria-hidden="true" />
                  <span>OUTBREAK MONITOR // CONCEPT UI</span>
                </div>
                <span className="project-preview-disclaimer">
                  Illustrative Preview &middot; Not Live Data
                </span>
              </div>

              <div
                className="project-preview-tabs"
                role="tablist"
                aria-label="Illustrative dashboard views"
              >
                {PREVIEW_TABS.map((tab) => {
                  const isSelected = activeView === tab.id
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      className={`project-preview-tab ${
                        isSelected ? 'project-preview-tab-active' : ''
                      }`}
                      onClick={() => setActiveView(tab.id)}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              <div className="project-preview-stage" role="tabpanel">
                {activeView === 'trends' && (
                  <div className="project-stage-panel">
                    <div className="project-stage-head">
                      <span>ILLUSTRATIVE TREND &amp; ENV. CORRELATION</span>
                      <span>TIME AXIS (CONCEPT)</span>
                    </div>

                    <svg
                      className="project-chart-svg"
                      viewBox="0 0 360 170"
                      fill="none"
                      aria-label="Illustrative trend and environmental factor line visualization"
                    >
                      <defs>
                        <linearGradient
                          id="atelierTrendFill"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="var(--accent)"
                            stopOpacity="0.24"
                          />
                          <stop
                            offset="100%"
                            stopColor="var(--accent)"
                            stopOpacity="0"
                          />
                        </linearGradient>
                      </defs>

                      <line
                        className="project-svg-grid"
                        x1="20"
                        y1="32"
                        x2="345"
                        y2="32"
                        strokeDasharray="3 3"
                      />
                      <line
                        className="project-svg-grid"
                        x1="20"
                        y1="74"
                        x2="345"
                        y2="74"
                        strokeDasharray="3 3"
                      />
                      <line
                        className="project-svg-grid"
                        x1="20"
                        y1="116"
                        x2="345"
                        y2="116"
                        strokeDasharray="3 3"
                      />
                      <line
                        className="project-svg-axis"
                        x1="20"
                        y1="146"
                        x2="345"
                        y2="146"
                      />
                      <line
                        className="project-svg-axis"
                        x1="20"
                        y1="20"
                        x2="20"
                        y2="146"
                      />

                      <path
                        className="project-chart-area"
                        d="M20 128 C 72 118, 108 88, 156 96 C 204 104, 240 52, 288 60 C 314 64, 330 42, 345 36 L 345 146 L 20 146 Z"
                        fill="url(#atelierTrendFill)"
                      />
                      <path
                        className="project-chart-line"
                        d="M20 128 C 72 118, 108 88, 156 96 C 204 104, 240 52, 288 60 C 314 64, 330 42, 345 36"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        className="project-svg-env-line"
                        d="M20 112 C 78 106, 124 94, 178 82 C 232 70, 282 78, 345 64"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                        strokeLinecap="round"
                      />

                      <circle
                        className="project-svg-node"
                        cx="156"
                        cy="96"
                        r="3.5"
                      />
                      <circle
                        className="project-svg-node-alt"
                        cx="288"
                        cy="60"
                        r="3.5"
                      />
                      <circle
                        className="project-svg-node"
                        cx="345"
                        cy="36"
                        r="3.5"
                      />
                    </svg>

                    <div className="project-stage-legend">
                      <span className="project-legend-item">
                        <span className="project-legend-swatch swatch-primary" />
                        <span>Disease Trend (Illustrative)</span>
                      </span>
                      <span className="project-legend-item">
                        <span className="project-legend-swatch swatch-secondary" />
                        <span>Environmental Factor</span>
                      </span>
                    </div>
                  </div>
                )}

                {activeView === 'indicators' && (
                  <div className="project-stage-panel">
                    <div className="project-stage-head">
                      <span>QUALITATIVE RISK FRAMEWORK</span>
                      <span>ILLUSTRATIVE STATES</span>
                    </div>

                    <ul className="project-indicator-list">
                      {ILLUSTRATIVE_INDICATORS.map((ind) => (
                        <li key={ind.code} className="project-indicator-row">
                          <div className="project-indicator-info">
                            <span className="project-indicator-code">
                              {ind.code}
                            </span>
                            <div>
                              <span className="project-indicator-name">
                                {ind.name}
                              </span>
                              <span className="project-indicator-dim">
                                {ind.dimension}
                              </span>
                            </div>
                          </div>
                          <span
                            className={`project-indicator-badge ${ind.tone}`}
                          >
                            {ind.state}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeView === 'geo' && (
                  <div className="project-stage-panel">
                    <div className="project-stage-head">
                      <span>GEOGRAPHICAL SURVEILLANCE GRID</span>
                      <span>SCHEMATIC ZONES</span>
                    </div>

                    <svg
                      className="project-geo-svg"
                      viewBox="0 0 320 170"
                      fill="none"
                      aria-label="Illustrative geographical surveillance grid schematic"
                    >
                      <path
                        className="project-svg-map-outline"
                        d="M44 46 L112 24 L196 38 L272 28 L286 98 L224 142 L118 136 L48 106 Z"
                        strokeWidth="1.2"
                      />
                      <line
                        className="project-svg-grid"
                        x1="120"
                        y1="24"
                        x2="120"
                        y2="142"
                        strokeDasharray="2 3"
                      />
                      <line
                        className="project-svg-grid"
                        x1="204"
                        y1="28"
                        x2="204"
                        y2="142"
                        strokeDasharray="2 3"
                      />
                      <line
                        className="project-svg-grid"
                        x1="44"
                        y1="86"
                        x2="286"
                        y2="86"
                        strokeDasharray="2 3"
                      />
                      <line
                        className="project-svg-connector"
                        x1="98"
                        y1="74"
                        x2="178"
                        y2="62"
                        strokeWidth="1.2"
                        strokeDasharray="3 3"
                      />
                      <line
                        className="project-svg-connector"
                        x1="178"
                        y1="62"
                        x2="234"
                        y2="104"
                        strokeWidth="1.2"
                        strokeDasharray="3 3"
                      />

                      <circle
                        className="project-geo-pulse"
                        cx="98"
                        cy="74"
                        r="14"
                      />
                      <circle
                        className="project-svg-node"
                        cx="98"
                        cy="74"
                        r="4"
                      />
                      <text
                        x="78"
                        y="100"
                        className="project-svg-label"
                      >
                        ZONE A
                      </text>

                      <circle
                        className="project-geo-pulse project-geo-pulse-delayed"
                        cx="178"
                        cy="62"
                        r="18"
                      />
                      <circle
                        className="project-svg-node-alt"
                        cx="178"
                        cy="62"
                        r="4.5"
                      />
                      <text
                        x="158"
                        y="44"
                        className="project-svg-label"
                      >
                        ZONE B
                      </text>

                      <circle
                        className="project-svg-node-muted"
                        cx="234"
                        cy="104"
                        r="4"
                      />
                      <text
                        x="214"
                        y="124"
                        className="project-svg-label"
                      >
                        ZONE C
                      </text>
                    </svg>
                  </div>
                )}
              </div>

              <div className="project-preview-footer">
                <div className="project-preview-strip">
                  <span className="project-strip-item">
                    <span className="project-strip-key">UI</span>
                    <span>Streamlit</span>
                  </span>
                  <span className="project-strip-item">
                    <span className="project-strip-key">PIPELINE</span>
                    <span>In Progress</span>
                  </span>
                  <span className="project-strip-item">
                    <span className="project-strip-key">BACKEND</span>
                    <span>Pending</span>
                  </span>
                </div>
                <span className="project-preview-caption">
                  Illustrative interface mockup &mdash; no fabricated metrics
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
