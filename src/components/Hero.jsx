import { useEffect, useState } from 'react'
import './Hero.css'

const ROLES = [
  'Data Analyst',
  'Data Science Student',
  'ML Systems Builder',
  'Student HOD · HITAM',
]

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (reducedMotion) return

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length)
    }, 2800)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <section id="hero" className="hero-section">
      <div className="hero-container">
        <div className="hero-grid">
          <div className="hero-editorial">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              <span>Data Science &middot; HITAM &middot; Third Year</span>
            </div>

            <h1 className="hero-title">
              <span className="hero-greeting">Hi, I&apos;m Deepnita.</span>
              <span className="hero-role-line">
                <span className="hero-role-prefix">I am a</span>
                <span className="hero-role-pill" aria-live="polite">
                  <span key={ROLES[roleIndex]} className="hero-role-text">
                    {ROLES[roleIndex]}
                  </span>
                </span>
              </span>
            </h1>

            <p className="hero-lead">
              Turning complex datasets into clear models, geospatial maps, and
              actionable insights &mdash; from epidemic surveillance to customer
              churn forecasting.
            </p>

            <div className="hero-actions">
              <a href="#doors" className="hero-btn hero-btn-primary">
                <span>Open the doors</span>
                <span className="hero-btn-arrow" aria-hidden="true">
                  &darr;
                </span>
              </a>
              <a href="#contact" className="hero-btn hero-btn-secondary">
                Get in touch
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-portrait-card">
              <img
                src={`${import.meta.env.BASE_URL}portrait.jpg`}
                alt="Deepnita Shivampeta"
                className="hero-portrait-img"
              />
            </div>
          </div>
        </div>

        <div className="hero-bottom-strip">
          <span>AVAILABLE FOR INTERNSHIPS</span>
          <span className="hero-bottom-hint">
            Hold anywhere on the background to pull the galaxy
          </span>
          <a href="#doors" className="hero-scroll-link">
            SCROLL TO EXPLORE &darr;
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
