import './Contact.css'

const DOOR_LINKS = [
  ['outbreak', 'Disease outbreaks'],
  ['churn', 'Churn and sales'],
  ['skills', 'Skills'],
  ['pond', 'Koi pond'],
]

function Contact({ onOpenDoor }) {
  const jumpToDoor = (doorId) => {
    onOpenDoor(doorId)
    document.getElementById('doors')?.scrollIntoView({ block: 'start' })
  }

  return (
    <section id="contact" className="contact-section">
      <h2>Got a data problem? Let’s solve it together.</h2>
      <p className="contact-message">
        I’m looking for an internship in data analytics. I’m also happy to talk
        about student research and project ideas.
      </p>
      <a href="mailto:deepshivammm@gmail.com" className="contact-mail">
        deepshivammm@gmail.com
      </a>
      <ul className="contact-links">
        <li>
          <a href="https://www.linkedin.com/in/deepnita-shivampeta-190ba3325/">
            LinkedIn
          </a>
        </li>
        <li>
          <a href="https://github.com/DeepnitaShivampeta">GitHub</a>
        </li>
      </ul>

      <footer className="contact-footer">
        <span>Deepnita Shivampeta, Hyderabad</span>
        <div>
          {DOOR_LINKS.map(([id, label]) => (
            <button key={id} type="button" onClick={() => jumpToDoor(id)}>
              {label}
            </button>
          ))}
        </div>
      </footer>
    </section>
  )
}

export default Contact
