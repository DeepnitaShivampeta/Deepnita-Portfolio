import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import KoiPond from './KoiPond'
import './DoorsSection.css'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

const DOORS = [
  {
    id: 'outbreak',
    plaque: 'Outbreaks',
    title: 'Smart Disease Outbreak Prediction & Monitoring',
    summary: 'Mapping past outbreaks in India and estimating the next month.',
  },
  {
    id: 'churn',
    plaque: 'Churn & sales',
    title: 'Customer Churn Prediction & Sales Forecasting',
    summary: 'Which customers may leave, and how much a shop will sell.',
  },
  {
    id: 'skills',
    plaque: 'Skills',
    title: 'What I work with',
    summary: 'The languages and tools behind both projects.',
  },
  {
    id: 'pond',
    plaque: 'Koi pond',
    title: 'Koi pond',
    summary: 'Seven fish that swim towards your ripples.',
  },
]

const OUTBREAK_TABS = [
  { id: 'curve', label: 'Through the year' },
  { id: 'diseases', label: 'Five diseases' },
  { id: 'geo', label: 'Five districts' },
]

// An example of the seasonal shape. These are not real counts.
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

const DISEASES = [
  ['Acute diarrhoeal disease', 'Main model'],
  ['Dengue', 'Main model, rises with the monsoon'],
  ['Chikungunya', 'Main model, spread by mosquitoes'],
  ['Malaria', 'Fewer records, exploratory only'],
  ['Cholera', 'Fewer records, exploratory only'],
]

const TELANGANA_DISTRICTS = [
  { name: 'Hyderabad', lat: 17.36, lon: 78.47 },
  { name: 'Rangareddy', lat: 17.13, lon: 78.4 },
  { name: 'Medchal-Malkajgiri', lat: 17.63, lon: 78.48 },
  { name: 'Hanumakonda', lat: 18.0, lon: 79.57 },
  { name: 'Karimnagar', lat: 18.43, lon: 79.13 },
]

const OUTBREAK_NOTES = [
  [
    'Cleaning the records',
    'There are 8,974 outbreak bulletins from India’s disease surveillance programme, 2009 to 2022. I did not delete any. If a row failed a check it went to a quarantine list, so I can go back and see why.',
  ],
  [
    'The map',
    'You start with 36 states and union territories and can open any of 735 districts. Districts load only when you need them.',
  ],
  [
    'Testing on 2019',
    'The models learn from 2009 to 2018. I kept 2019 aside and used it only for testing. The probabilities are calibrated with Platt scaling.',
  ],
  [
    'What’s next',
    'It is about 75% built. The last part is a chatbot that answers questions from the platform’s own data.',
  ],
]

const CCPA_SHOTS = [
  {
    id: 'rf',
    label: 'Churn results',
    file: 'projects/ccpa-rf.jpg',
    caption:
      'One row per customer. 0 means they stay, 1 means they may leave. Accuracy here is 0.7828.',
  },
  {
    id: 'sarima',
    label: 'Sales forecast',
    file: 'projects/ccpa-sarima.jpg',
    caption:
      'The SARIMA forecast as a curve and a table. The tuned model has an AIC of 20069.51.',
  },
  {
    id: 'upload',
    label: 'File upload',
    file: 'projects/ccpa-upload.jpg',
    caption: 'CSV or Excel files up to 50 MB, with no fixed column names.',
  },
  {
    id: 'login',
    label: 'Sign-in',
    file: 'projects/ccpa-login.jpg',
    caption: 'Each user signs in to reach their own data and forecasts.',
  },
]

const CHURN_NOTES = [
  [
    'Why Random Forest',
    'I chose it over a Cox model because the sales data was noisy, had gaps and was not linear. I also compared logistic regression and decision trees.',
  ],
  [
    'Festival peaks',
    'Sales rise around festivals, so I used SARIMA and SARIMAX, which can learn a season. Linear regression was my baseline.',
  ],
]

const SKILLS = [
  ['Programming', 'Python, SQL, Java, C'],
  [
    'Analysis',
    'Data cleaning, exploratory analysis, statistics, visualisation, Excel, Power BI, Recharts',
  ],
  [
    'Machine learning',
    'Pandas, NumPy, Scikit-learn, Random Forest, logistic regression, decision trees, SARIMA and SARIMAX, feature engineering, testing on later years, Platt calibration',
  ],
  [
    'Building and sharing',
    'FastAPI, Pydantic, MongoDB, React, Vite, Streamlit, Jupyter, Google Colab, Kaggle, GitHub, VS Code',
  ],
]

const DOOR = {
  shut: { rotateY: 0 },
  ajar: { rotateY: -64 },
  open: { rotateY: -104 },
}

function Tabs({ label, items, value, onChange }) {
  return (
    <div className="room-tabs" role="group" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={value === item.id}
          onClick={() => onChange(item.id)}
        >
          {item.label}
          {value === item.id && (
            <motion.span
              layoutId="room-tab-line"
              transition={{ type: 'spring', stiffness: 380, damping: 34 }}
            />
          )}
        </button>
      ))}
    </div>
  )
}

function Notes({ items }) {
  return (
    <div className="room-notes">
      {items.map(([title, text]) => (
        <section key={title}>
          <h4>{title}</h4>
          <p>{text}</p>
        </section>
      ))}
    </div>
  )
}

function YearChart() {
  const [narrow] = useState(() => window.innerWidth < 700)
  const width = narrow ? 400 : 900
  const [left, right, top, bottom] = [44, width - 10, 26, 330]
  const step = (right - left) / EPIDEMIC_MONTHS.length
  const y = (prob) => bottom - (prob / 0.65) * (bottom - top)
  const points = EPIDEMIC_MONTHS.map((d, i) => [
    left + (i + 0.5) * step,
    y(d.prob),
  ])
  const names = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')

  return (
    <figure>
        <svg
          className="year-chart"
          viewBox={`0 0 ${width} 370`}
          role="img"
          aria-label="Example year. Bulletins and the predicted chance of an outbreak both rise from June, peak in August and fall by December."
        >
          {[0, 0.2, 0.4, 0.6].map((v) => (
            <g key={v}>
              <line x1={left} x2={right} y1={y(v)} y2={y(v)} />
              <text x={left - 8} y={y(v) + 5} textAnchor="end">
                {v * 100}%
              </text>
            </g>
          ))}
          {EPIDEMIC_MONTHS.map((d, i) => {
            const h = (d.bulletins / 120) * (bottom - top)
            return (
              <g key={names[i]}>
                <motion.rect
                  className={i > 5 && i < 10 ? 'is-monsoon' : ''}
                  style={{ originY: 1 }}
                  initial={{ scaleY: 0.05 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 110, damping: 17, delay: i * 0.04 }}
                  x={left + i * step + step * 0.16}
                  y={bottom - h}
                  width={step * 0.68}
                  height={h}
                />
                <text x={left + (i + 0.5) * step} y={bottom + 24} textAnchor="middle">
                  {narrow ? names[i][0] : names[i]}
                </text>
              </g>
            )
          })}
          <line className="alert" x1={left} x2={right} y1={y(0.28)} y2={y(0.28)} />
          <text className="alert-text" x={left + 4} y={y(0.28) - 8}>
            Flagged above 28%
          </text>
          <motion.path
            d={`M${points.map((p) => p.join(' ')).join('L')}`}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, delay: 0.25, ease: 'easeInOut' }}
          />
          {points.map(([px, py]) => (
            <circle key={px} cx={px} cy={py} r="5" />
          ))}
        </svg>
      <figcaption>
        The line is the chance of an outbreak next month. The bars are
        bulletins, darker from July to October. This shows the usual shape of a
        year, not real counts.
      </figcaption>
    </figure>
  )
}

function DistrictMap() {
  const spot = (d) => [
    60 + ((d.lon - 78.2) / 1.6) * 420,
    330 - ((d.lat - 17) / 1.6) * 300,
  ]
  return (
    <figure>
      <svg
        className="district-map"
        viewBox="0 0 620 350"
        role="img"
        aria-label="Hyderabad, Rangareddy and Medchal-Malkajgiri close together, with Karimnagar and Hanumakonda to the north-east"
      >
        {TELANGANA_DISTRICTS.map((d) => {
          const [px, py] = spot(d)
          return (
            <g key={d.name}>
              <circle cx={px} cy={py} r="9" />
              <text x={px + 18} y={py + 7}>
                {d.name}
              </text>
            </g>
          )
        })}
      </svg>
      <figcaption>
        Climate data for these five Telangana districts is collected from
        Open-Meteo every 24 hours. They are placed by latitude and longitude.
      </figcaption>
    </figure>
  )
}

function OutbreakRoom() {
  const [tab, setTab] = useState('curve')
  return (
    <>
      <p className="room-lead">
        A web platform that maps past disease outbreaks across India and
        estimates the chance of one next month, for each district.
      </p>
      <Tabs label="Outbreak views" items={OUTBREAK_TABS} value={tab} onChange={setTab} />
      <div className="room-stage">
        {tab === 'curve' && <YearChart />}
        {tab === 'diseases' && (
          <>
            <dl className="room-table">
              {DISEASES.map(([name, note]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{note}</dd>
                </div>
              ))}
            </dl>
            <p className="room-small">
              Together the models cover 241 districts and 438 disease and
              district series.
            </p>
          </>
        )}
        {tab === 'geo' && <DistrictMap />}
      </div>
      <Notes items={OUTBREAK_NOTES} />
      <p className="room-built">
        <strong>Built with</strong> React, Vite and Recharts, a FastAPI backend
        with more than 25 endpoints, Pydantic, MongoDB, Python, Pandas, NumPy,
        Scikit-learn, Streamlit and Open-Meteo ERA5 climate data.
      </p>
    </>
  )
}

function ChurnRoom() {
  const [shotId, setShotId] = useState('rf')
  const shot = CCPA_SHOTS.find((s) => s.id === shotId)
  return (
    <>
      <p className="room-lead">
        A web app that learns from more than 20,000 Amazon sales records from
        Kaggle. It marks customers who may leave, with 78.28% accuracy, and
        forecasts sales.
      </p>
      <Tabs label="Screens from the app" items={CCPA_SHOTS} value={shotId} onChange={setShotId} />
      <figure className="room-shot">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={shot.id}
            src={asset(shot.file)}
            alt={`${shot.label} screen`}
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -40, opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        </AnimatePresence>
        <figcaption>{shot.caption}</figcaption>
      </figure>
      <Notes items={CHURN_NOTES} />
      <p className="room-built">
        <strong>Built with</strong> Python, Pandas, Scikit-learn and SARIMAX.
      </p>
    </>
  )
}

function SkillsRoom() {
  return (
    <dl className="room-table is-large">
      {SKILLS.map(([name, list]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{list}</dd>
        </div>
      ))}
    </dl>
  )
}

function PondRoom({ theme }) {
  return (
    <>
      <p className="room-lead">
        A break from the data. Tap the water and the seven koi turn towards the
        ripples.
      </p>
      <KoiPond theme={theme} />
    </>
  )
}

const ROOMS = {
  outbreak: OutbreakRoom,
  churn: ChurnRoom,
  skills: SkillsRoom,
  pond: PondRoom,
}

function DoorsSection({ activeDoor, onSelectDoor, theme }) {
  const section = useRef(null)
  const previous = useRef(activeDoor)
  const timer = useRef(0)
  const [opening, setOpening] = useState(null)
  const Room = ROOMS[activeDoor]
  const door = DOORS.find((d) => d.id === activeDoor)

  useEffect(() => {
    if (previous.current === activeDoor) return
    previous.current = activeDoor
    section.current.scrollIntoView({ block: 'start' })
  }, [activeDoor])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  // Let the door swing open before walking in.
  const enter = (id) => {
    if (opening) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onSelectDoor(id)
      return
    }
    setOpening(id)
    timer.current = window.setTimeout(() => {
      setOpening(null)
      onSelectDoor(id)
    }, 620)
  }

  if (Room) {
    return (
      <section id="doors" ref={section} className={`room room-${activeDoor}`}>
        <header className="room-head">
          <button type="button" className="room-back" onClick={() => onSelectDoor(null)}>
            Back to the doors
          </button>
          <motion.h2
            key={activeDoor}
            initial={{ x: -50 }}
            animate={{ x: 0 }}
            transition={{ type: 'spring', stiffness: 110, damping: 18 }}
          >
            {door.title}
          </motion.h2>
        </header>
        <motion.div
          className="room-body"
          key={activeDoor}
          initial={{ y: 60 }}
          animate={{ y: 0 }}
          transition={{ type: 'spring', stiffness: 110, damping: 20 }}
        >
          <Room theme={theme} />
        </motion.div>
        <nav className="room-next" aria-label="Other doors">
          {DOORS.filter((d) => d.id !== activeDoor).map((d) => (
            <button
              key={d.id}
              type="button"
              className={`paint-${d.id}`}
              onClick={() => onSelectDoor(d.id)}
            >
              {d.plaque}
            </button>
          ))}
        </nav>
      </section>
    )
  }

  return (
    <section id="doors" ref={section} className="hall">
      <div className="hall-head">
        <h2>Magic happens behind the doors</h2>
        <p>Two projects, my skills and a koi pond. Pick one.</p>
      </div>
      <ul className="hall-doors">
        {DOORS.map((d) => (
          <li key={d.id}>
            <motion.button
              initial="shut"
              animate={opening === d.id ? 'open' : 'shut'}
              whileHover={opening === d.id ? 'open' : 'ajar'}
              whileFocus={opening === d.id ? 'open' : 'ajar'}
              type="button"
              className="door"
              onClick={() => enter(d.id)}
              aria-label={`Open ${d.title}`}
            >
              <span className={`door-inside inside-${d.id}`} aria-hidden="true">
                {d.id === 'skills' && 'Python SQL Pandas Excel Power\u00a0BI FastAPI React'}
              </span>
              <motion.span
                className={`door-leaf paint-${d.id}`}
                aria-hidden="true"
                variants={DOOR}
                transition={{ type: 'spring', stiffness: 90, damping: 15 }}
              >
                <span className="door-plate">{d.plaque}</span>
                <span className="door-panel" />
                <span className="door-panel" />
                <span className="door-knob" />
              </motion.span>
            </motion.button>
            <p>{d.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default DoorsSection
