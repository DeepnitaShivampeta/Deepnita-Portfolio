import './Contact.css'

function MailIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function ArrowUpRightIcon() {
  return (
    <svg
      className="contact-channel-arrow"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  )
}

function Contact({ onOpenDoor }) {
  const jumpToDoor = (doorId) => {
    onOpenDoor(doorId)
    const section = document.getElementById('doors')
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-eyebrow">04 // LET&apos;S COLLABORATE</div>

        <div className="contact-grid">
          <div className="contact-lead-col">
            <h2 className="contact-heading">
              Got a data problem?{' '}
              <span className="contact-heading-em">Let&apos;s solve it together.</span>
            </h2>
            <p className="contact-message">
              Open to conversations with recruiters, data teams, and
              collaborators interested in Data Analytics, ML engineering,
              student research projects, and emerging opportunities.
            </p>
            <div className="contact-availability">
              <span className="contact-status-dot" aria-hidden="true" />
              <span>Available for internships &amp; collaborative builds</span>
            </div>
          </div>

          <div className="contact-channels">
            <a href="mailto:deepshivammm@gmail.com" className="contact-channel">
              <div className="contact-channel-meta">
                <span className="contact-channel-code">CH-01 // DIRECT EMAIL</span>
                <span className="contact-channel-row">
                  <span className="contact-channel-icon">
                    <MailIcon />
                  </span>
                  <span className="contact-channel-value">
                    deepshivammm@gmail.com
                  </span>
                </span>
              </div>
              <ArrowUpRightIcon />
            </a>

            <a
              href="https://www.linkedin.com/in/deepnita-shivampeta-190ba3325/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel"
            >
              <div className="contact-channel-meta">
                <span className="contact-channel-code">
                  CH-02 // PROFESSIONAL PROFILE
                </span>
                <span className="contact-channel-row">
                  <span className="contact-channel-icon">
                    <LinkedInIcon />
                  </span>
                  <span className="contact-channel-value">
                    LinkedIn &mdash; Deepnita Shivampeta
                  </span>
                </span>
              </div>
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>

        <footer className="contact-footer">
          <div className="contact-footer-brand">
            <span className="contact-colophon-name">Deepnita Shivampeta</span>
            <span className="contact-colophon-meta">
              DATA SCIENCE &middot; ASPIRING DATA ANALYST &middot; HITAM
            </span>
          </div>

          <div className="contact-footer-links">
            <button type="button" onClick={() => jumpToDoor('outbreak')}>
              Smart Disease Outbreak Prediction
            </button>
            <button type="button" onClick={() => jumpToDoor('churn')}>
              Customer Churn Prediction &amp; Sales Forecasting
            </button>
            <button type="button" onClick={() => jumpToDoor('skills')}>
              Tech Stack
            </button>
            <button type="button" onClick={() => jumpToDoor('pond')}>
              Koi Sanctuary
            </button>
          </div>
        </footer>
      </div>
    </section>
  )
}

export default Contact
