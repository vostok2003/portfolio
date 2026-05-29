import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const SECTIONS = [
  { id: 'edu-2022', year: '2022', title: 'Education', desc: 'B.Tech Computer Science Engineering — VIT Vellore', type: 'edu' },
  { id: 'intern-2024', year: '2024', title: 'Internship — Jurident', desc: 'Software Development Intern — frontend/backend integrations, auth, realtime systems', type: 'intern' },
  { id: 'mathblitz-2024', year: '2024', title: 'MathBlitz', desc: 'Realtime Multiplayer Math Platform — React, Node, Socket.io', type: 'project' },
  { id: 'airesume-2025', year: '2025', title: 'AI Resume Builder', desc: 'AI-powered resume generation — OpenAI/Gemini integrations', type: 'project' },
  { id: 'realtime-2025', year: '2025', title: 'Realtime + AI Engineering', desc: 'Realtime systems, AI workflows, scaling', type: 'milestone' },
  { id: 'future', year: 'Future', title: 'Goals', desc: 'Continue building scalable realtime and AI-native products', type: 'future' }
]

export default function Timeline(){
  const containerRef = useRef()
  const [active, setActive] = useState(SECTIONS[0].id)

  useEffect(()=>{
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting && e.intersectionRatio > 0.55){
          setActive(e.target.id)
        }
      })
    }, { threshold: 0.55 })

    const els = containerRef.current.querySelectorAll('.timeline-section')
    els.forEach(el=> obs.observe(el))
    return ()=> obs.disconnect()
  },[])

  return (
    <div className="timeline-outer">
      <aside className="timeline-rail">
        <svg className="timeline-svg" width="80" height="100%" viewBox="0 0 80 600" preserveAspectRatio="none" aria-hidden>
          <path d="M40 20 C40 120 40 240 40 360 C40 480 40 560 40 740" stroke="rgba(255,255,255,0.08)" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>

        <div className="rail-nodes">
          {SECTIONS.map((s,i)=> (
            <motion.div key={s.id} className={`timeline-node ${active===s.id? 'active':''}`} animate={{ scale: active===s.id? 1.5:1 }} transition={{ duration: 0.3 }} style={{ marginTop: i===0?12:48 }} />
          ))}
        </div>
      </aside>

      <div className="timeline-content" ref={containerRef}>
        {SECTIONS.map((s,i)=> {
          const side = i % 2 === 0 ? 'left' : 'right'
          const initial = side === 'left' ? { opacity:0, x:-120, rotateY:12 } : { opacity:0, x:120, rotateY:-12 }
          return (
            <section id={s.id} key={s.id} className={`timeline-section ${side} ${active===s.id? 'active':''}`}>
              <div className="year">{s.year}</div>

              <motion.div className="card magnetic" initial={initial} whileInView={{ opacity:1, x:0, rotateY:0 }} viewport={{ amount:0.55 }} transition={{ duration:1.1, ease:[0.22,1,0.36,1] }}>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </motion.div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
