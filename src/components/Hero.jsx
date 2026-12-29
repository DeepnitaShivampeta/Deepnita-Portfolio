import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import PocketGalaxy from './PocketGalaxy'
import './Hero.css'

const rise = (delay) => ({
  initial: { y: 48 },
  animate: { y: 0 },
  transition: { type: 'spring', stiffness: 90, damping: 16, delay },
})

function Hero({ theme }) {
  const section = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ['start start', 'end start'],
  })
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', still ? '0%' : '-12%'])

  return (
    <section id="hero" ref={section} className="hero-section">
      <PocketGalaxy theme={theme} />
      <div className="hero-words">
        <h1>
          <motion.span {...rise(0)}>Hi, I’m</motion.span>{' '}
          <motion.span {...rise(0.08)}>Deepnita.</motion.span>
        </h1>
        <p className="hero-lead">
          I’m a third-year Data Science student at HITAM, Hyderabad. I like
          taking messy data and working out what it says. So far that has meant
          disease outbreaks across India, and why customers leave a shop.
        </p>
        <p className="hero-lead">
          I’m looking for an internship in data analytics.
        </p>
        <div className="hero-actions">
          <a href="#doors" className="hero-btn">
            See my projects
          </a>
          <a href="mailto:deepshivammm@gmail.com">Write to me</a>
        </div>
      </div>
      <motion.div
        className="hero-portrait"
        initial={still ? false : { clipPath: 'inset(0% 0% 100% 0%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 0.9, ease: [0.2, 0.75, 0.25, 1] }}
      >
        <motion.img
          src={`${import.meta.env.BASE_URL}portrait.jpg`}
          width="472"
          height="836"
          alt="Deepnita Shivampeta"
          style={{ y: drift }}
        />
      </motion.div>
      <p className="hero-hint">
        Press and hold the background to pull the stars.
      </p>
    </section>
  )
}

export default Hero
