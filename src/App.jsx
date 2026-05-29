import React, { useEffect } from 'react'
import Hero from './components/Hero'
import Timeline from './components/Timeline'
import Cursor from './components/Cursor'
import ProjectShowcase from './components/ProjectShowcase'
import CentralCore from './components/CentralCore'
import ContactTerminal from './components/ContactTerminal'
import Lenis from 'lenis'

export default function App(){
  useEffect(()=>{
    const lenis = new Lenis({
      duration: 1.2,
      smooth: true,
      smoothWheel: true,
      wheelMultiplier: 0.9
    })

    function raf(time){
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)
    return ()=>{}
  },[])

  return (
    <div className="app-root">
      <Cursor />
      <div className="noise" />
      <main className="container">
        <section className="hero-section">
          <Hero />
        </section>

        <section className="timeline-shell">
          <Timeline />
        </section>

        <section className="projects-shell">
          <ProjectShowcase />
        </section>

        <section className="skills-shell">
          <CentralCore />
        </section>

        <section className="contact-shell">
          <ContactTerminal />
        </section>
      </main>
    </div>
  )
}
