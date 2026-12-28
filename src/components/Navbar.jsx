import { useState } from 'react'
import './Navbar.css'

const NAV_ITEMS = [
  { label: 'Home', href: '#hero', type: 'section', id: 'hero' },
  { label: 'Outbreak ML', href: '#doors', type: 'door', doorId: 'outbreak' },
  { label: 'Churn & Sales', href: '#doors', type: 'door', doorId: 'churn' },
  { label: 'Tech Stack', href: '#doors', type: 'door', doorId: 'skills' },
  { label: 'Leadership', href: '#leadership', type: 'section', id: 'leadership' },
  { label: 'Participation', href: '#participation', type: 'section', id: 'participation' },
  { label: 'Contact', href: '#contact', type: 'section', id: 'contact' },
]

function SunIcon() {
  return (
    <svg
      width="16"
      height="16"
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
      width="16"
      height="16"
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
        width="17"
        height="17"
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
      width="17"
      height="17"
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

function Navbar({ theme, onToggleTheme, activeDoor, onOpenDoor }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNavClick = (event, item) => {
    setMenuOpen(false)
    if (item.type === 'door') {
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
          <span className="navbar-brand-mark" aria-hidden="true" />
          <span className="navbar-brand-name">Deepnita Shivampeta</span>
        </a>

        <div className="navbar-right">
          <ul
            className={`navbar-links ${menuOpen ? 'navbar-links-open' : ''}`}
          >
            {NAV_ITEMS.map((item) => {
              const isDoorActive =
                item.type === 'door' && activeDoor === item.doorId
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`navbar-link ${
                      isDoorActive ? 'navbar-link-active' : ''
                    }`}
                    onClick={(e) => handleNavClick(e, item)}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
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
