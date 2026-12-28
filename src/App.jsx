import { useEffect, useState } from 'react'
import './App.css'
import PocketGalaxy from './components/PocketGalaxy'
import CursorEffects from './components/CursorEffects'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import DoorsSection from './components/DoorsSection'
import TimelineSection from './components/TimelineSection'
import ParticipationSection from './components/ParticipationSection'
import Contact from './components/Contact'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark'
  try {
    const saved = localStorage.getItem('portfolio-theme')
    if (saved === 'light' || saved === 'dark') {
      return saved
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  } catch {
    return 'dark'
  }
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [activeDoor, setActiveDoor] = useState(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <>
      <PocketGalaxy theme={theme} />
      <CursorEffects />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeDoor={activeDoor}
        onOpenDoor={setActiveDoor}
      />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <DoorsSection
          activeDoor={activeDoor}
          onSelectDoor={setActiveDoor}
          theme={theme}
        />
        <TimelineSection />
        <ParticipationSection />
        <Contact onOpenDoor={setActiveDoor} />
      </main>
    </>
  )
}

export default App
