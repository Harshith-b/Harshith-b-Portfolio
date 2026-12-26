import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { FALLBACK_PORTFOLIO } from './data/fallback'
import Header from './components/Header'
import SectorNav from './components/SectorNav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import SpecSheet from './components/SpecSheet'
import Paddock from './components/Paddock'
import PitWallChat from './components/PitWallChat'
import ContactFooter from './components/ContactFooter'

const SECTION_IDS = ['top', 'projects', 'experience', 'specs', 'paddock', 'pitwall', 'contact']

export default function App() {
  const [data, setData] = useState(FALLBACK_PORTFOLIO)
  const [apiConnected, setApiConnected] = useState(false)
  const [activeSection, setActiveSection] = useState('top')

  // Hydrate dynamically from FastAPI backend when available
  useEffect(() => {
    let cancelled = false
    fetch('/api/portfolio')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('offline'))))
      .then((json) => {
        if (!cancelled && json?.profile) {
          setData(json)
          setApiConnected(true)
        }
      })
      .catch(() => {
        // Fallback data already active — zero broken UI
      })
    return () => {
      cancelled = true
    }
  }, [])

  // Track active section for live SectorNav & Header highlight
  useEffect(() => {
    const observers = SECTION_IDS.map((id) => {
      const el = document.getElementById(id)
      if (!el) return null
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(id)
          })
        },
        { rootMargin: '-38% 0px -50% 0px', threshold: 0 }
      )
      observer.observe(el)
      return observer
    })
    return () => observers.forEach((obs) => obs && obs.disconnect())
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0c0d10]">
        <Header
          profile={data.profile}
          activeSection={activeSection}
          apiConnected={apiConnected}
        />
        <SectorNav activeSection={activeSection} />
        <main>
          <Hero profile={data.profile} />
          <Projects projects={data.projects} />
          <Experience
            experience={data.experience}
            education={data.education}
            certifications={data.certifications}
          />
          <SpecSheet skillsMatrix={data.skills_matrix} />
          <Paddock paddock={data.paddock} />
          <PitWallChat />
        </main>
        <ContactFooter profile={data.profile} />
      </div>
    </MotionConfig>
  )
}
