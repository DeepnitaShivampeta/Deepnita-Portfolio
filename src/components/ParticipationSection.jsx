import { motion } from 'motion/react'
import './ParticipationSection.css'

const EVENTS = [
  {
    name: 'Smart India Hackathon 2026',
    place: 'HITAM, college round',
    date: 'September 2026',
    description:
      'We took real problem statements and turned them into working analytical prototypes.',
  },
  {
    name: 'Hackfiniti',
    place: 'BVRIT College',
    date: 'March 2026',
    description:
      'An inter-college hackathon. We solved problems quickly as a team and backed our solutions with data.',
  },
  {
    name: 'Hack with AI',
    place: 'KL University',
    date: 'February 2026',
    description:
      'We built and pitched AI and ML workflows in a short time, alongside students from several colleges.',
  },
  {
    name: 'Smart India Hackathon 2025',
    place: 'HITAM, college round',
    date: 'September 2025',
    description:
      'I took part in the selection round and worked on ideas and scope with my team.',
  },
]

function ParticipationSection() {
  return (
    <section id="participation" className="participation-section">
      <h2>Hackathons</h2>
      <ul>
        {EVENTS.map((ev) => (
          <motion.li
            key={ev.name}
            initial={{ y: 44 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 90, damping: 18 }}
          >
            <p>{ev.date}</p>
            <div>
              <h3>{ev.name}</h3>
              <p>{ev.place}</p>
            </div>
            <p>{ev.description}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

export default ParticipationSection
