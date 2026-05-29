import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const PROJECTS = [
  { id: 'mathblitz', title: 'MathBlitz', desc: 'Real-time multiplayer math battles', url: 'https://mathblitz-two.vercel.app/' },
  { id: 'ai-resume', title: 'AI Resume Builder', desc: 'AI-powered resume generation', url: 'https://ai-resume-builder-mocha-zeta.vercel.app/' }
]

export default function ProjectShowcase(){
  const containerRef = useRef()
  const [active, setActive] = useState(PROJECTS[0].id)

  useEffect(()=>{
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting && e.intersectionRatio > 0.5){
          setActive(e.target.dataset.id)
        }
      })
    }, { threshold: 0.5 })

    const els = containerRef.current.querySelectorAll('.project-panel')
    els.forEach(el=> obs.observe(el))
    return ()=> obs.disconnect()
  },[])

  return (
    <div className="projects-outer" ref={containerRef}>
      {PROJECTS.map(p=> {
        const reverse = p.id === 'mathblitz' // mathblitz previews should be on the right
        return (
        <section key={p.id} data-id={p.id} className={`project-panel ${active===p.id? 'active':''}`}>
          {reverse ? (
            <>
              <div className="project-right text-left">
                <motion.h2
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: active===p.id?1:0.3, y: active===p.id?0:20 }}
                  transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }}
                >{p.title}</motion.h2>
                <p className="project-desc">{p.desc}</p>
              </div>

              <motion.div
                className="project-left preview-right"
                initial={{ scale: 0.98, opacity: 0.6 }}
                animate={{ scale: active===p.id?1:0.94, opacity: active===p.id?1:0.24 }}
                transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
              >
                <div className="preview-card">
                  <iframe title={p.title} src={p.url} frameBorder="0" />
                </div>
              </motion.div>
            </>
          ) : (
            <>
              <motion.div
                className="project-left preview-left"
                initial={{ scale: 0.98, opacity: 0.6 }}
                animate={{ scale: active===p.id?1:0.94, opacity: active===p.id?1:0.24 }}
                transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
              >
                <div className="preview-card">
                  <iframe title={p.title} src={p.url} frameBorder="0" />
                </div>
              </motion.div>

              <div className="project-right text-right">
                <motion.h2
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: active===p.id?1:0.3, y: active===p.id?0:20 }}
                  transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }}
                >{p.title}</motion.h2>
                <p className="project-desc">{p.desc}</p>
              </div>
            </>
          )}
        </section>
      )})}
    </div>
  )
}
