import { useEffect } from 'react'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { About, Contact, Footer, Maker, Projects, Stack, Timeline } from './components/Sections'
import { useReveal } from './hooks/useReveal'

export default function App() {
  useReveal()

  // Brilho que segue o cursor
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      document.documentElement.style.setProperty('--cx', `${e.clientX}px`)
      document.documentElement.style.setProperty('--cy', `${e.clientY}px`)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <>
      <div className="cursor-glow" aria-hidden />
      <Nav />
      <main>
        <Hero />
        <About />
        <Stack />
        <Projects />
        <Timeline />
        <Maker />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
