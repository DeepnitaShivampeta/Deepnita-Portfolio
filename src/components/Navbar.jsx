import { useState } from 'react'
import './Navbar.css'

const NAV_ITEMS = [
  { label: 'Outbreak project', href: '#doors', doorId: 'outbreak' },
  { label: 'Churn project', href: '#doors', doorId: 'churn' },
  { label: 'Skills', href: '#doors', doorId: 'skills' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Hackathons', href: '#participation' },
  { label: 'Contact', href: '#contact' },
]

function SunIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  )
}

function MenuIcon({ isOpen }) {
  if (isOpen) {
    return (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    )
  }

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  )
}

function Navbar({ theme, onToggleTheme, onOpenDoor }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNavClick = (event, item) => {
    setMenuOpen(false)
    if (item.doorId) {
      event.preventDefault()
      onOpenDoor(item.doorId)
      const section = document.getElementById('doors')
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  return (
    <header className="navbar">
      <nav className="navbar-container" aria-label="Primary navigation">
        <a
          href="#hero"
          className="navbar-brand"
          onClick={() => setMenuOpen(false)}
        >
          Deepnita Shivampeta
        </a>

        <div className="navbar-right">
          <ul
            className={`navbar-links ${menuOpen ? 'navbar-links-open' : ''}`}
          >
            {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="navbar-link"
                    onClick={(e) => handleNavClick(e, item)}
                  >
                    {item.label}
                  </a>
                </li>
            ))}
          </ul>

          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            className="navbar-toggle"
            aria-expanded={menuOpen}
            aria-label={
              menuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <MenuIcon isOpen={menuOpen} />
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
