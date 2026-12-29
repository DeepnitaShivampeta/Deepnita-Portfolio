import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import './TimelineSection.css'

const LEADERSHIP_MILESTONES = [
  {
    year: '2026',
    range: '2026 to 2027, current',
    title: 'Student HOD, Data Science',
    org: 'Student Self Governance (SSG), HITAM',
    description:
      'I represent the Data Science students, lead academic initiatives and help coordinate the department.',
  },
  {
    year: '2025',
    range: '2025 to 2026',
    title: 'Student Coordinator',
    org: 'Student Self Governance (SSG), HITAM',
    description:
      'I coordinated department events, worked with other teams and kept students informed.',
  },
  {
    year: '2024',
    range: 'Now in third year',
    title: 'B.Tech in Data Science',
    org: 'Hyderabad Institute of Technology and Management (HITAM)',
    description:
      'I study statistics, exploratory data analysis, machine learning and SQL, and build apps with them.',
  },
]

function TimelineSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const itemRefs = useRef([])

  useEffect(() => {
    const nodes = itemRefs.current.filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting)
        if (hit) setActiveIndex(Number(hit.target.dataset.index))
      },
      { rootMargin: '-42% 0px -56% 0px' }
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const { year } = LEADERSHIP_MILESTONES[activeIndex]

  return (
    <section id="leadership" className="timeline-section">
      <div className="timeline-side">
        <h2>Leading at college</h2>
        <p className="timeline-year" aria-hidden="true">
          {[...year].map((digit, i) => (
            <span key={i}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.b
                  key={digit}
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  exit={{ y: '-100%' }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                >
                  {digit}
                </motion.b>
              </AnimatePresence>
            </span>
          ))}
        </p>
      </div>

      <ol className="timeline-track">
        {LEADERSHIP_MILESTONES.map((item, idx) => (
          <li
            key={item.year}
            ref={(el) => {
              itemRefs.current[idx] = el
            }}
            data-index={idx}
            className={idx === activeIndex ? 'is-active' : ''}
          >
            <p>{item.range}</p>
            <h3>{item.title}</h3>
            <p className="timeline-org">{item.org}</p>
            <p>{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default TimelineSection
