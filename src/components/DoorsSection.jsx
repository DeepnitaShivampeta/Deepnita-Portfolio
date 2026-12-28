import { useState } from 'react'
import KoiPond from './KoiPond'
import './DoorsSection.css'

const DOORS = [
  {
    id: 'outbreak',
    number: '01',
    plaque: 'Smart Disease Outbreak Prediction',
    title: 'Smart Disease Outbreak Prediction & Monitoring',
    subtitle: 'Full-Stack Epidemiological Surveillance Platform · ~75% Complete',
    summary:
      'Verified 8,974 Indian IDSP/EpiClim outbreak bulletins (2009–2022) with interactive 36-State / 735-District choropleth mapping, audited temporal ML models, automated Open-Meteo ERA5 climate collection, and a planned real-time grounded AI chatbot.',
    highlights: [
      'React 19 + FastAPI (25+ endpoints) + MongoDB architecture',
      '36 States/UTs & 735 Districts SVG drilldown map',
      'Platt-calibrated temporal ML (2009–2018 train, 2019 holdout)',
      '5-district Telangana Open-Meteo ERA5 climate pilot',
    ],
    doorClass: 'door-terracotta',
  },
  {
    id: 'churn',
    number: '02',
    plaque: 'Customer Churn Prediction & Sales Forecasting',
    title: 'Customer Churn Prediction & Sales Forecasting',
    subtitle: 'Dual-Model ML Platform (CCPA) · Amazon Sales Dataset',
    summary:
      'End-to-end ML web dashboard trained on 20,000+ Kaggle Amazon Sales records combining Random Forest churn classification (78.28% live accuracy) with auto-tuned SARIMA/SARIMAX seasonal sales forecasting (AIC 20069.51).',
    highlights: [
      'Random Forest chosen over Cox Model for noisy, non-linear data',
      'Auto-tuned SARIMA / SARIMAX capturing festive demand peaks',
      'Authenticated login & schema-agnostic CSV/XLSX uploader',
      '4 real dashboard screenshots inside this room',
    ],
    doorClass: 'door-teal',
  },
  {
    id: 'skills',
    number: '03',
    plaque: 'Tech Stack',
    title: 'Skills, Tools & Technical Capabilities',
    subtitle: 'Programming · Analytics · ML Modeling · Full-Stack Workflow',
    summary:
      'A curated breakdown of the languages, statistical techniques, machine learning libraries, databases, and visualization tools powering my academic research and applied projects.',
    highlights: [
      'Python, SQL, Java & C programming foundations',
      'EDA, Statistical Analysis, Excel & Power BI',
      'Scikit-learn, Pandas, NumPy, SARIMA & Temporal ML',
      'FastAPI, MongoDB, React 19, Recharts & Streamlit',
    ],
    doorClass: 'door-plum',
  },
  {
    id: 'pond',
    number: '04',
    plaque: 'Koi Sanctuary',
    title: 'Interactive Koi Pond',
    subtitle: 'Dual-Mode Generative Motion · Tap the water',
    summary:
      'A calm creative coding interlude inspired by generative motion design. Tap anywhere on the water to send concentric ripples and watch articulated koi gently curve toward them — switchable between Night and Day ponds.',
    highlights: [
      'Multi-segment spine kinematics for 7 articulated koi',
      'Night mode: midnight water, moon reflection & fireflies',
      'Day mode: sunlit jade water, caustics & soft shadows',
      'Built from scratch on Retina-scaled HTML5 Canvas',
    ],
    doorClass: 'door-gold',
  },
]

const OUTBREAK_STACK = [
  'React 19',
  'Vite',
  'Recharts',
  'FastAPI',
  'Pydantic',
  'MongoDB',
  'Python',
  'Scikit-learn',
  'Pandas & NumPy',
  'Streamlit',
  'Open-Meteo ERA5',
]

const OUTBREAK_STATUS = [
  {
    task: 'Non-destructive EpiClim cleaning & quarantine (8,974 bulletins)',
    state: 'Completed',
    tone: 'done',
  },
  {
    task: 'FastAPI backend (25+ endpoints) & MongoDB persistence',
    state: 'Completed',
    tone: 'done',
  },
  {
    task: 'React 19 dashboard + 36 States / 735 Districts SVG choropleth',
    state: 'Completed',
    tone: 'done',
  },
  {
    task: 'Audited temporal ML research API (2019 holdout + Platt scaling)',
    state: 'Completed',
    tone: 'done',
  },
  {
    task: 'CSV/XLSX ingestion & 5-district Telangana climate pilot (Ph. 4B.2)',
    state: 'Completed',
    tone: 'done',
  },
  {
    task: 'Real-time grounded AI chatbot (SSE/WS over FastAPI endpoints)',
    state: 'Planned (~25% left)',
    tone: 'progress',
  },
]

const OUTBREAK_TABS = [
  { id: 'curve', label: 'Epidemic Curve' },
  { id: 'diseases', label: '5-Disease Models' },
  { id: 'geo', label: 'Telangana Pilot' },
]

// Illustrative seasonal IDSP bulletin pattern & Platt-calibrated p(t+1)
const EPIDEMIC_MONTHS = [
  { m: 'J', bulletins: 24, prob: 0.14 },
  { m: 'F', bulletins: 28, prob: 0.16 },
  { m: 'M', bulletins: 38, prob: 0.21 },
  { m: 'A', bulletins: 46, prob: 0.24 },
  { m: 'M', bulletins: 54, prob: 0.27 },
  { m: 'J', bulletins: 72, prob: 0.36 },
  { m: 'J', bulletins: 96, prob: 0.49 },
  { m: 'A', bulletins: 108, prob: 0.56 },
  { m: 'S', bulletins: 92, prob: 0.46 },
  { m: 'O', bulletins: 68, prob: 0.34 },
  { m: 'N', bulletins: 42, prob: 0.22 },
  { m: 'D', bulletins: 30, prob: 0.15 },
]

const POOLED_DISEASES = [
  {
    name: 'Acute Diarrhoeal Disease',
    scope: 'Core Pooled · Primary',
    tone: 'core',
  },
  {
    name: 'Dengue',
    scope: 'Core Pooled · Monsoon-Driven',
    tone: 'core',
  },
  {
    name: 'Chikungunya',
    scope: 'Core Pooled · Vector-Borne',
    tone: 'core',
  },
  {
    name: 'Malaria',
    scope: 'Exploratory · Low-Volume Ranking',
    tone: 'exploratory',
  },
  {
    name: 'Cholera',
    scope: 'Exploratory · Low-Volume Ranking',
    tone: 'exploratory',
  },
]

const TELANGANA_DISTRICTS = [
  { name: 'Hyderabad', lat: 17.36, lon: 78.47, coords: '17.36°N, 78.47°E', status: 'Active' },
  { name: 'Rangareddy', lat: 17.13, lon: 78.40, coords: '17.13°N, 78.40°E', status: 'Active' },
  { name: 'Medchal–Malkajgiri', lat: 17.63, lon: 78.48, coords: '17.63°N, 78.48°E', status: 'Active' },
  { name: 'Hanumakonda', lat: 18.00, lon: 79.57, coords: '18.00°N, 79.57°E', status: 'Active' },
  { name: 'Karimnagar', lat: 18.43, lon: 79.13, coords: '18.43°N, 79.13°E', status: 'Active' },
]

const CCPA_SHOTS = [
  {
    id: 'rf',
    label: 'Random Forest Churn',
    src: `${import.meta.env.BASE_URL}projects/ccpa-rf.jpg`,
    caption:
      'Random Forest Classification output showing 0.7828 live dashboard accuracy with per-customer churn flags (0 = retained, 1 = churn risk).',
  },
  {
    id: 'sarima',
    label: 'SARIMA Forecast',
    src: `${import.meta.env.BASE_URL}projects/ccpa-sarima.jpg`,
    caption:
      'Auto-tuned SARIMA time-series forecast curve (AIC 20069.5103) highlighting seasonal demand trajectory and numeric prediction ledger.',
  },
  {
    id: 'upload',
    label: 'ML Uploader',
    src: `${import.meta.env.BASE_URL}projects/ccpa-upload.jpg`,
    caption:
      'Schema-agnostic drag-and-drop CSV/XLSX/XLS uploader (up to 50 MB) designed for dynamic, fast, and secure ML analysis.',
  },
  {
    id: 'login',
    label: 'Auth Portal',
    src: `${import.meta.env.BASE_URL}projects/ccpa-login.jpg`,
    caption:
      'Dedicated login and registration portal protecting user datasets and forecasting sessions.',
  },
]

const SKILL_GROUPS = [
  {
    index: '01',
    code: 'CORE SYNTAX',
    category: 'Programming',
    accent: 'var(--door-1-light)',
    skills: ['Python', 'SQL', 'Java', 'C'],
  },
  {
    index: '02',
    code: 'ANALYSIS & BI',
    category: 'Data Analytics & BI',
    accent: 'var(--door-2-light)',
    skills: [
      'Data Cleaning',
      'Exploratory Data Analysis',
      'Data Visualization',
      'Statistical Analysis',
      'Data Interpretation',
      'Excel',
      'Power BI',
      'Recharts',
    ],
  },
  {
    index: '03',
    code: 'MODELING',
    category: 'Data Science & ML',
    accent: 'var(--door-3-light)',
    skills: [
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Random Forest',
      'Logistic Regression',
      'Decision Trees',
      'SARIMA / SARIMAX',
      'Temporal Validation',
      'Platt Calibration',
      'Feature Engineering',
    ],
  },
  {
    index: '04',
    code: 'FULL-STACK & WORKFLOW',
    category: 'Tools & Platforms',
    accent: 'var(--door-4-light)',
    skills: [
      'FastAPI',
      'Pydantic',
      'MongoDB',
      'React 19',
      'Vite',
      'Streamlit',
      'Jupyter Notebook',
      'Google Colab',
      'Kaggle',
      'GitHub',
      'VS Code',
    ],
  },
]

function OutbreakRoom() {
  const [tab, setTab] = useState('curve')

  // Chart geometry for Epidemic Curve (SVG 380 x 190)
  const plotLeft = 34
  const plotRight = 352
  const plotTop = 24
  const plotBottom = 152
  const plotW = plotRight - plotLeft
  const plotH = plotBottom - plotTop
  const barStep = plotW / EPIDEMIC_MONTHS.length
  const barW = barStep * 0.56
  const maxBulletins = 120
  const maxProb = 0.65
  const thresholdY = plotBottom - (0.28 / maxProb) * plotH

  const probPoints = EPIDEMIC_MONTHS.map((d, i) => {
    const x = plotLeft + i * barStep + barStep / 2
    const y = plotBottom - (d.prob / maxProb) * plotH
    return { x, y, ...d }
  })
  const probPath = probPoints
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ')

  // Coordinate mapping for Telangana Pilot (lat 17.0..18.6, lon 78.2..79.8)
  const mapCoords = (lat, lon) => ({
    x: 42 + ((lon - 78.2) / 1.6) * 296,
    y: 132 - ((lat - 17.0) / 1.6) * 106,
  })

  return (
    <div className="room-content">
      <div className="room-hero-head">
        <div>
          <span className="room-kicker">CASE STUDY 01 &middot; PHASE 4B.2</span>
          <h3 className="room-title">
            Smart Disease Outbreak Prediction &amp; Monitoring System
          </h3>
          <p className="room-desc">
            A full-stack epidemiological analytics platform combining verified
            Indian IDSP/EpiClim outbreak records, interactive ADM1/ADM2
            geospatial drilldowns, audited temporal ML models, and automated
            reanalysis climate collection &mdash; now preparing a real-time AI
            query assistant.
          </p>
        </div>

        <div className="room-progress-card">
          <div className="room-progress-top">
            <span>Build Progress</span>
            <strong>~75%</strong>
          </div>
          <div className="room-progress-track">
            <div className="room-progress-fill" style={{ width: '75%' }} />
          </div>
          <span className="room-progress-note">
            Phase 4B.2 Complete &middot; Chatbot Next
          </span>
        </div>
      </div>

      <div className="room-metrics-grid">
        <div className="room-feature-card">
          <span className="room-card-num">01</span>
          <h4>Verified EpiClim Pipeline</h4>
          <p>
            Non-destructive cleaning &amp; quarantine over 8,974 Indian IDSP
            outbreak bulletins (2009&ndash;2022) with dual-metric aggregation.
          </p>
        </div>
        <div className="room-feature-card">
          <span className="room-card-num">02</span>
          <h4>India Geospatial Map</h4>
          <p>
            Custom SVG choropleth spanning 36 States/UTs (ADM1) with lazy-loaded
            drilldown into 735 Districts (ADM2) and percentile hotspot tiers.
          </p>
        </div>
        <div className="room-feature-card">
          <span className="room-card-num">03</span>
          <h4>Audited Temporal ML API</h4>
          <p>
            Expanding-window training (2009&ndash;2018), untouched 2019 holdout,
            Platt calibration, 5-disease pooled models &amp; cold-start checks.
          </p>
        </div>
        <div className="room-feature-card room-feature-accent">
          <span className="room-card-num">04</span>
          <h4>Climate Pilot &amp; AI Chatbot</h4>
          <p>
            Automated 24h Open-Meteo ERA5 collector for 5 Telangana districts,
            with a planned grounded chatbot querying FastAPI endpoints live.
          </p>
        </div>
      </div>

      <div className="room-split">
        <div className="room-panel">
          <div className="room-panel-head">
            <span>IMPLEMENTATION STATUS</span>
            <span>6 TRACKS</span>
          </div>
          <ul className="status-list">
            {OUTBREAK_STATUS.map((item) => (
              <li key={item.task} className="status-row">
                <span className="status-task">{item.task}</span>
                <span className={`status-pill status-${item.tone}`}>
                  {item.state}
                </span>
              </li>
            ))}
          </ul>

          <div className="room-stack-wrap">
            <span className="room-stack-label">TECHNOLOGY STACK</span>
            <div className="room-chip-list">
              {OUTBREAK_STACK.map((tech) => (
                <span key={tech} className="room-chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="room-panel">
          <div className="room-panel-head">
            <span>EPIDEMIOLOGICAL SURVEILLANCE MONITOR</span>
            <span className="room-disclaimer">Concept · Not Live</span>
          </div>

          <div className="room-tabs" role="tablist" aria-label="Outbreak views">
            {OUTBREAK_TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                className={`room-tab ${tab === item.id ? 'is-active' : ''}`}
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {tab === 'curve' && (
            <div className="room-stage">
              <svg
                className="outbreak-svg"
                viewBox="0 0 380 186"
                fill="none"
                aria-label="Illustrative epidemic curve combining monthly outbreak bulletins, Platt-calibrated next-month probability, and validation threshold 0.28"
              >
                {/* Monsoon peak band (Jul-Oct: indices 6..9) */}
                <rect
                  x={plotLeft + 6 * barStep}
                  y={plotTop}
                  width={4 * barStep}
                  height={plotH}
                  rx="4"
                  fill="rgba(69, 162, 168, 0.1)"
                />
                <text
                  x={plotLeft + 8 * barStep}
                  y={plotTop - 7}
                  textAnchor="middle"
                  fill="#6bc4ca"
                  fontSize="7.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  MONSOON PEAK (JUL–OCT)
                </text>

                {/* Horizontal gridlines & Y ticks */}
                {[0, 0.2, 0.4, 0.6].map((val) => {
                  const y = plotBottom - (val / maxProb) * plotH
                  return (
                    <g key={val}>
                      <line
                        x1={plotLeft}
                        y1={y}
                        x2={plotRight}
                        y2={y}
                        stroke="rgba(245,239,230,0.08)"
                        strokeDasharray={val === 0 ? undefined : '2 4'}
                      />
                      <text
                        x={plotLeft - 6}
                        y={y + 3}
                        textAnchor="end"
                        fill="rgba(245,239,230,0.52)"
                        fontSize="7.5"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {val.toFixed(1)}
                      </text>
                    </g>
                  )
                })}

                {/* Validation threshold line p = 0.28 */}
                <line
                  x1={plotLeft}
                  y1={thresholdY}
                  x2={plotRight}
                  y2={thresholdY}
                  stroke="#d97b5f"
                  strokeWidth="1.2"
                  strokeDasharray="4 3"
                />
                <text
                  x={plotRight - 2}
                  y={thresholdY - 4}
                  textAnchor="end"
                  fill="#d97b5f"
                  fontSize="7.2"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Threshold p = 0.28
                </text>

                {/* Monthly bulletin bars */}
                {EPIDEMIC_MONTHS.map((d, i) => {
                  const bh = (d.bulletins / maxBulletins) * plotH
                  const bx = plotLeft + i * barStep + (barStep - barW) / 2
                  const by = plotBottom - bh
                  const isMonsoon = i >= 6 && i <= 9
                  return (
                    <g key={`${d.m}-${i}`}>
                      <rect
                        x={bx}
                        y={by}
                        width={barW}
                        height={bh}
                        rx="2.5"
                        fill={
                          isMonsoon
                            ? 'rgba(69, 162, 168, 0.62)'
                            : 'rgba(245, 239, 230, 0.18)'
                        }
                      />
                      <text
                        x={bx + barW / 2}
                        y={plotBottom + 13}
                        textAnchor="middle"
                        fill="rgba(245,239,230,0.58)"
                        fontSize="7.8"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {d.m}
                      </text>
                    </g>
                  )
                })}

                {/* Platt-calibrated probability curve p(t+1) */}
                <path
                  d={probPath}
                  stroke="#dfb059"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {probPoints.map((pt, i) => (
                  <circle
                    key={`pt-${i}`}
                    cx={pt.x}
                    cy={pt.y}
                    r={pt.prob >= 0.28 ? 3.2 : 2.3}
                    fill={pt.prob >= 0.28 ? '#dfb059' : '#171210'}
                    stroke="#dfb059"
                    strokeWidth="1.4"
                  />
                ))}

                <text
                  x={plotLeft + plotW / 2}
                  y="179"
                  textAnchor="middle"
                  fill="rgba(245,239,230,0.46)"
                  fontSize="7.2"
                  fontFamily="JetBrains Mono, monospace"
                >
                  CALENDAR MONTH (ILLUSTRATIVE SEASONAL PATTERN)
                </text>
              </svg>

              <div className="outbreak-legend">
                <span>
                  <i className="leg-bar leg-teal" />
                  Monthly Bulletins
                </span>
                <span>
                  <i className="leg-dot leg-gold" />
                  Platt Prob. p(t+1)
                </span>
                <span>
                  <i className="leg-dash leg-terra" />
                  Threshold 0.28
                </span>
              </div>
            </div>
          )}

          {tab === 'diseases' && (
            <div className="room-stage room-safeguards">
              <ul className="disease-allowlist">
                {POOLED_DISEASES.map((d) => (
                  <li key={d.name} className="disease-row">
                    <strong>{d.name}</strong>
                    <span className={`disease-scope scope-${d.tone}`}>
                      {d.scope}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="disease-footnote">
                241 eligible districts &middot; 438 disease-district series &middot;
                Untouched 2019 holdout
              </div>
            </div>
          )}

          {tab === 'geo' && (
            <div className="room-stage">
              <svg
                className="outbreak-svg"
                viewBox="0 0 380 156"
                fill="none"
                aria-label="Coordinate plot of five Telangana Open-Meteo ERA5 pilot districts"
              >
                {/* Lat/Lon grid */}
                {[38, 76, 114].map((gy) => (
                  <line
                    key={`h-${gy}`}
                    x1="28"
                    y1={gy}
                    x2="352"
                    y2={gy}
                    stroke="rgba(245,239,230,0.07)"
                    strokeDasharray="3 4"
                  />
                ))}
                {[95, 190, 285].map((gx) => (
                  <line
                    key={`v-${gx}`}
                    x1={gx}
                    y1="16"
                    x2={gx}
                    y2="138"
                    stroke="rgba(245,239,230,0.07)"
                    strokeDasharray="3 4"
                  />
                ))}

                {/* Dashed links from Hyderabad hub */}
                {TELANGANA_DISTRICTS.slice(1).map((d) => {
                  const hub = mapCoords(17.36, 78.47)
                  const pt = mapCoords(d.lat, d.lon)
                  return (
                    <line
                      key={`lnk-${d.name}`}
                      x1={hub.x}
                      y1={hub.y}
                      x2={pt.x}
                      y2={pt.y}
                      stroke="rgba(69,162,168,0.38)"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                  )
                })}

                {/* District nodes plotted by real lat/lon */}
                {TELANGANA_DISTRICTS.map((d) => {
                  const pt = mapCoords(d.lat, d.lon)
                  const isHub = d.name === 'Hyderabad'
                  const labelX = d.lon > 79.3 ? pt.x - 8 : pt.x + 9
                  const anchor = d.lon > 79.3 ? 'end' : 'start'
                  const labelY = d.name === 'Rangareddy' ? pt.y + 11 : pt.y + 3
                  return (
                    <g key={d.name}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isHub ? 12 : 8.5}
                        fill={
                          isHub
                            ? 'rgba(223,176,89,0.2)'
                            : 'rgba(69,162,168,0.16)'
                        }
                        stroke={isHub ? '#dfb059' : '#45a2a8'}
                        strokeWidth="1"
                      />
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isHub ? 4.2 : 3.4}
                        fill={isHub ? '#dfb059' : '#6bc4ca'}
                      />
                      <text
                        x={labelX}
                        y={labelY}
                        textAnchor={anchor}
                        fill="#f5efe6"
                        fontSize="8.2"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {d.name.replace('Medchal–Malkajgiri', 'Medchal')}
                      </text>
                    </g>
                  )
                })}

                <text
                  x="190"
                  y="149"
                  textAnchor="middle"
                  fill="rgba(245,239,230,0.45)"
                  fontSize="7"
                  fontFamily="JetBrains Mono, monospace"
                >
                  TELANGANA ERA5-SEAMLESS PILOT · 78.4°E–79.6°E / 17.1°N–18.4°N
                </text>
              </svg>

              <ul className="district-list compact">
                {TELANGANA_DISTRICTS.map((d) => (
                  <li key={d.name} className="district-row">
                    <div>
                      <strong>{d.name}</strong>
                      <span>{d.coords}</span>
                    </div>
                    <span className="district-badge">{d.status}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ChurnRoom() {
  const [shotId, setShotId] = useState('rf')
  const activeShot = CCPA_SHOTS.find((s) => s.id === shotId) || CCPA_SHOTS[0]

  return (
    <div className="room-content">
      <div className="room-hero-head">
        <div>
          <span className="room-kicker">CASE STUDY 02 &middot; DUAL-MODEL ML</span>
          <h3 className="room-title">
            Customer Churn Prediction &amp; Sales Forecasting (CCPA)
          </h3>
          <p className="room-desc">
            A machine learning web application built on 20,000+ Kaggle Amazon
            Sales records combining Random Forest churn classification with
            auto-tuned SARIMA / SARIMAX time-series forecasting to flag at-risk
            customers and anticipate seasonal demand peaks.
          </p>
        </div>

        <div className="room-kpi-pair">
          <div className="room-kpi-box">
            <strong>78.28%</strong>
            <span>RF Live Accuracy</span>
          </div>
          <div className="room-kpi-box">
            <strong>20k+</strong>
            <span>Dataset Records</span>
          </div>
        </div>
      </div>

      <div className="room-gallery-panel">
        <div className="room-tabs" role="tablist" aria-label="CCPA dashboard screenshots">
          {CCPA_SHOTS.map((shot) => (
            <button
              key={shot.id}
              type="button"
              role="tab"
              aria-selected={shotId === shot.id}
              className={`room-tab ${shotId === shot.id ? 'is-active' : ''}`}
              onClick={() => setShotId(shot.id)}
            >
              {shot.label}
            </button>
          ))}
        </div>

        <figure className="ccpa-figure">
          <div className="ccpa-image-frame">
            <img src={activeShot.src} alt={activeShot.label} />
          </div>
          <figcaption className="ccpa-caption">
            <span className="ccpa-caption-tag">LIVE APP CAPTURE</span>
            <span>{activeShot.caption}</span>
          </figcaption>
        </figure>
      </div>

      <div className="room-metrics-grid three-col">
        <div className="room-feature-card">
          <span className="room-card-num">WHY RANDOM FOREST</span>
          <h4>Beats Cox Model</h4>
          <p>
            Chosen for non-linear retail patterns, automatic feature
            interactions, and resilience to missing or noisy transaction records.
          </p>
        </div>
        <div className="room-feature-card">
          <span className="room-card-num">TIME-SERIES</span>
          <h4>Auto-Tuned SARIMA</h4>
          <p>
            Models seasonality and festive demand spikes with AIC 20069.5103,
            paired with Linear Regression baseline comparisons.
          </p>
        </div>
        <div className="room-feature-card">
          <span className="room-card-num">TECH &amp; PIPELINE</span>
          <h4>End-to-End Analytics</h4>
          <p>
            Python, Pandas, Scikit-learn, SARIMAX, Logistic Regression &amp;
            Decision Tree benchmarks, plus CSV/XLSX upload workflow.
          </p>
        </div>
      </div>
    </div>
  )
}

function SkillsRoom() {
  return (
    <div className="room-content">
      <div className="room-hero-head">
        <div>
          <span className="room-kicker">CAPABILITIES &amp; WORKFLOW</span>
          <h3 className="room-title">Technical Stack &amp; Analytical Toolkit</h3>
          <p className="room-desc">
            Languages, statistical methods, ML frameworks, databases, and
            frontend tools I use to take datasets from raw CSVs to deployed,
            interactive insights.
          </p>
        </div>
      </div>

      <div className="skills-room-grid">
        {SKILL_GROUPS.map((group) => (
          <article key={group.category} className="skills-room-card">
            <div className="skills-room-card-head">
              <span className="skills-room-idx" style={{ color: group.accent }}>
                {group.index} // {group.code}
              </span>
              <h4>{group.category}</h4>
            </div>
            <div className="skills-room-chips">
              {group.skills.map((skill) => (
                <span key={skill} className="room-chip">
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

function PondRoom({ theme }) {
  return (
    <div className="room-content">
      <div className="room-hero-head">
        <div>
          <span className="room-kicker">CREATIVE CODING INTERLUDE</span>
          <h3 className="room-title">Interactive Koi Sanctuary</h3>
          <p className="room-desc">
            A quiet pause between case studies. Tap the water to ripple the
            surface and watch seven articulated koi gently drift toward the
            waves &mdash; automatically synced to your theme, with a manual
            Day/Night toggle below.
          </p>
        </div>
      </div>

      <KoiPond theme={theme} />
    </div>
  )
}

function DoorsSection({ activeDoor, onSelectDoor, theme }) {
  const [hoveredDoor, setHoveredDoor] = useState('outbreak')
  const previewDoor =
    DOORS.find((d) => d.id === (hoveredDoor || 'outbreak')) || DOORS[0]

  return (
    <section id="doors" className="doors-section">
      <div className="doors-container">
        <div className="doors-header">
          <span className="doors-eyebrow">01 // EXPLORE THE ATELIER</span>
          <h2 className="doors-heading">Magic happens behind the doors</h2>
          <p className="doors-subheading">
            {activeDoor
              ? 'Switch rooms using the tabs above or step back to the corridor anytime.'
              : 'Hover to peek inside, or click any door to step into my projects, skills, and creative sandbox.'}
          </p>
        </div>

        {!activeDoor ? (
          <>
            <div className="doors-corridor" role="list">
              {DOORS.map((door) => {
                const isPreview = previewDoor.id === door.id
                return (
                  <button
                    key={door.id}
                    type="button"
                    role="listitem"
                    className={`door-frame ${door.doorClass} ${
                      isPreview ? 'is-focused' : ''
                    }`}
                    onMouseEnter={() => setHoveredDoor(door.id)}
                    onFocus={() => setHoveredDoor(door.id)}
                    onClick={() => onSelectDoor(door.id)}
                    aria-label={`Open door ${door.number}: ${door.plaque}`}
                  >
                    <div className="door-inner-glow" aria-hidden="true">
                      <span className="door-enter-hint">Enter &rarr;</span>
                    </div>

                    <div className="door-leaf">
                      <div className="door-plaque">
                        <span className="door-plaque-num">{door.number}</span>
                        <span className="door-plaque-text">{door.plaque}</span>
                      </div>
                      <div className="door-panel door-panel-top" aria-hidden="true" />
                      <div className="door-panel door-panel-bottom" aria-hidden="true" />
                      <span className="door-handle" aria-hidden="true" />
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="door-preview-card" aria-live="polite">
              <div className="door-preview-left">
                <span className="door-preview-kicker">
                  DOOR {previewDoor.number} // {previewDoor.plaque.toUpperCase()}
                </span>
                <h3>{previewDoor.title}</h3>
                <p>{previewDoor.summary}</p>
                <button
                  type="button"
                  className="door-preview-cta"
                  onClick={() => onSelectDoor(previewDoor.id)}
                >
                  Step inside &rarr;
                </button>
              </div>
              <ul className="door-preview-list">
                {previewDoor.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <div className="room-view">
            <div className="room-nav-bar">
              <button
                type="button"
                className="back-to-doors-btn"
                onClick={() => onSelectDoor(null)}
              >
                &larr; Back to the doors
              </button>

              <div className="room-switcher" role="tablist" aria-label="Switch door">
                {DOORS.map((door) => (
                  <button
                    key={door.id}
                    type="button"
                    role="tab"
                    aria-selected={activeDoor === door.id}
                    className={`room-switch-pill ${
                      activeDoor === door.id ? 'is-active' : ''
                    }`}
                    onClick={() => onSelectDoor(door.id)}
                  >
                    <span>{door.number}</span>
                    <span>{door.plaque}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="room-shell">
              {activeDoor === 'outbreak' && <OutbreakRoom />}
              {activeDoor === 'churn' && <ChurnRoom />}
              {activeDoor === 'skills' && <SkillsRoom />}
              {activeDoor === 'pond' && <PondRoom theme={theme} />}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default DoorsSection
