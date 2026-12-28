import PocketGalaxy from './PocketGalaxy'
import './Hero.css'

function Hero({ theme }) {
  return (
    <section id="hero" className="hero-section">
      <PocketGalaxy theme={theme} />
      <div className="hero-words">
        <h1>
          Hi, I’m <span>Deepnita.</span>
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
      <img
        src={`${import.meta.env.BASE_URL}portrait.jpg`}
        width="472"
        height="836"
        alt="Deepnita Shivampeta"
        className="hero-portrait"
      />
      <p className="hero-hint">
        Press and hold the background to pull the stars.
      </p>
    </section>
  )
}

export default Hero
