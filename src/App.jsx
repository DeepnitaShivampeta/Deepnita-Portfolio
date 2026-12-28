import { useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import DoorsSection from './components/DoorsSection'
import TimelineSection from './components/TimelineSection'
import ParticipationSection from './components/ParticipationSection'
import Contact from './components/Contact'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  try {
    const saved = localStorage.getItem('portfolio-theme')
    if (saved === 'light' || saved === 'dark') {
      return saved
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  } catch {
    return 'light'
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
    <MotionConfig reducedMotion="user">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenDoor={setActiveDoor}
      />
      <main>
        <Hero theme={theme} />
        <DoorsSection
          activeDoor={activeDoor}
          onSelectDoor={setActiveDoor}
          theme={theme}
        />
        <TimelineSection />
        <ParticipationSection />
        <Contact onOpenDoor={setActiveDoor} />
      </main>
    </MotionConfig>
  )
}

export default App
