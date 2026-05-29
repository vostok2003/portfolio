import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Districts (control-panel style modules)
const DISTRICTS = [
  { key: 'frontend', title: 'FRONTEND DISTRICT', items: ['React.js','Next.js','Tailwind CSS','JavaScript','Framer Motion','TypeScript'], pos: { left: '22%', top: '22%' } },
  { key: 'backend', title: 'BACKEND DISTRICT', items: ['Node.js','Express.js','Socket.io','REST APIs','Authentication','WebSockets','GitHub','Docker'], pos: { left: '78%', top: '22%' } },
  { key: 'ai', title: 'AI DISTRICT', items: ['OpenAI APIs','Gemini APIs','Prompt Engineering','Cursor','Claude','GitHub Copilot','Python'], pos: { left: '50%', top: '8%' } },
  { key: 'database', title: 'DATABASE & CLOUD', items: ['MongoDB','Firebase','Docker','AWS Concepts','SQL'], pos: { left: '50%', top: '78%' } }
]

const PROJECTS = [
  { key: 'mathblitz', title: 'MathBlitz', pos: { left: '28%', top: '58%' } },
  { key: 'airesume', title: 'AI Resume Builder', pos: { left: '50%', top: '34%' } },
  { key: 'jurident', title: 'Jurident Internship', pos: { left: '72%', top: '58%' } }
]

const RELATIONS = {
  mathblitz: { districts: ['frontend','backend','database'], reveal: {
    frontend: ['React.js','Tailwind CSS','JavaScript'],
    backend: ['Node.js','Express.js','Socket.io','WebSockets','Authentication'],
    database: ['MongoDB']
  }},
 airesume: { districts: ['frontend','ai','database'], reveal:{
    frontend: ['React.js','Tailwind CSS'],
    ai: ['OpenAI APIs','Gemini APIs','Prompt Engineering'],
    database: ['MongoDB']
  }},
  jurident: { districts: ['backend','frontend'], reveal:{
    backend: ['REST APIs','Authentication','Express.js','Realtime Systems'],
    frontend: ['React.js','JavaScript']
  }}
}

export default function CentralCore(){
  const rootRef = useRef(null)
  const coreRef = useRef(null)
  const districtRefs = useRef({})
  const projectRefs = useRef({})
  const particleRefs = useRef([])

  const [stage, setStage] = useState(0) // controls scroll entry sequence
  const [hoveredProject, setHoveredProject] = useState(null)
  const [activeLines, setActiveLines] = useState([])

  useEffect(()=>{
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){
        // staged reveal
        setTimeout(()=> setStage(1), 120) // grid
        setTimeout(()=> setStage(2), 420) // core
        setTimeout(()=> setStage(3), 700) // districts
        setTimeout(()=> setStage(4), 980) // projects
        setTimeout(()=> setStage(5), 1300) // ready to interact
      } })
    }, { threshold: 0.2 })
    if(rootRef.current) obs.observe(rootRef.current)
    return ()=> obs.disconnect()
  },[])

  useEffect(()=>{
    // recompute active lines (with randomized traveler timing) when hoveredProject changes
    if(!hoveredProject){ setActiveLines([]); return }
    const rel = RELATIONS[hoveredProject]
    if(!rel) return

    const rootRect = rootRef.current.getBoundingClientRect()
    const lines = []
    const projEl = projectRefs.current[hoveredProject]
    if(!projEl) return
    const pr = projEl.getBoundingClientRect()
    const sx = pr.left + pr.width/2 - rootRect.left
    const sy = pr.top + pr.height/2 - rootRect.top

    const easings = ['cubic-bezier(.22,1,.36,1)','cubic-bezier(.4,0,0.2,1)','cubic-bezier(.25,0.46,.45,1)']
    rel.districts.forEach(dk=>{
      const el = districtRefs.current[dk]
      if(!el) return
      const r = el.getBoundingClientRect()
      const tx = r.left + r.width/2 - rootRect.left
      const ty = r.top + r.height/2 - rootRect.top

      // build a smooth cubic bezier path from project -> target
      const cx1 = sx
      const cy1 = (sy + ty)/2
      const cx2 = tx
      const cy2 = (sy + ty)/2
      const d = `M ${sx} ${sy} C ${cx1} ${cy1} ${cx2} ${cy2} ${tx} ${ty}`
      const dur = 1.2 + Math.random() * 1.2
      const delay = Math.random() * 0.35
      const ease = easings[Math.floor(Math.random() * easings.length)]
      lines.push({ key: `${hoveredProject}-${dk}`, d, sx, sy, tx, ty, dur, delay, ease, dk })
    })
    setActiveLines(lines)
  },[hoveredProject])

  // localized particle activation: compute which particles are near the hovered project
  const [nearbyParticles, setNearbyParticles] = useState([])
  useEffect(()=>{
    if(!hoveredProject){ setNearbyParticles([]); return }
    const rootRect = rootRef.current.getBoundingClientRect()
    const projEl = projectRefs.current[hoveredProject]
    if(!projEl) return
    const pr = projEl.getBoundingClientRect()
    const px = pr.left + pr.width/2 - rootRect.left
    const py = pr.top + pr.height/2 - rootRect.top

    const threshold = Math.max(180, Math.min(340, window.innerWidth * 0.18))
    const near = []
    for(let i=0;i<(particleRefs.current.length||0);i++){
      const pel = particleRefs.current[i]
      if(!pel) continue
      const r = pel.getBoundingClientRect()
      const x = r.left + r.width/2 - rootRect.left
      const y = r.top + r.height/2 - rootRect.top
      const dist = Math.hypot(px - x, py - y)
      if(dist <= threshold) near.push(i)
    }
    setNearbyParticles(near)
  },[hoveredProject, stage])

  function handleProjectEnter(key){
    setHoveredProject(key)
  }
  function handleProjectLeave(){
    setHoveredProject(null)
  }

  return (
    <section ref={rootRef} className="engineering-ecosystem" style={{ minHeight:'140vh' }}>
      <div className={`bg-grid ${stage>0? 'visible':''}`} />

      <motion.div className="core-wrap" initial={{ scale:0.8, opacity:0 }} animate={ stage>=2? { scale:1, opacity:1 } : {} } transition={{ duration:0.9 }}>
        <motion.div className="core" ref={coreRef} animate={ stage>=2? { scale:[1,1.03,1], rotate:[0,1,0] } : {} } transition={{ duration:8, repeat: Infinity, ease:'easeInOut' }}>
          <div className="core-inner">
            <div className="core-title">HARSHIT'S</div>
            <div className="core-label">ENGINEERING</div>
            <div className="core-title small">ECOSYSTEM</div>
            <div className="core-sub">Realtime Systems • Backend • AI</div>
          </div>
          <div className="core-effects">
            <span className="outer-glow" />
            <span className="rotating-border" />
            <span className="pulse-ring" />
          </div>
        </motion.div>
      </motion.div>

      {/* Districts */}
      {DISTRICTS.map(d=> (
        <motion.div
          key={d.key}
          ref={el=> districtRefs.current[d.key]=el}
          className={`district-module ${hoveredProject && RELATIONS[hoveredProject] && RELATIONS[hoveredProject].districts.includes(d.key)? 'active':''}`}
          style={{ left: d.pos.left, top: d.pos.top, opacity: stage>=3? 1:0, transform: stage>=3? 'none':'translateY(12px)' }}
          onMouseEnter={()=> setHoveredProject(null)}
        >
              <div className="district-header">{d.title}</div>
              <div className="district-status">STATUS: ACTIVE</div>
              <div className="district-count">{d.items.length} CONNECTED MODULES</div>
              <div className="district-badges">
                {d.items.slice(0,5).map(it=> (<span key={it} className="badge">{it}</span>))}
              </div>
              <div className="district-modules">
                {/* when active, reveal skills (detailed) */}
                <AnimatePresence>
                  {hoveredProject && RELATIONS[hoveredProject] && RELATIONS[hoveredProject].reveal[d.key] && (
                    <motion.div className="reveal-list" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }} transition={{ staggerChildren:0.08 }}>
                      {RELATIONS[hoveredProject].reveal[d.key].map(it=> (
                        <motion.div key={it} className="reveal-item" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.28 }}>{it}</motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
        </motion.div>
      ))}

      {/* Projects (primary interaction nodes) */}
      {PROJECTS.map(p=> (
        <motion.div
          key={p.key}
          ref={el=> projectRefs.current[p.key]=el}
          className={`project-node ${hoveredProject===p.key? 'is-hovered':''}`}
          style={{ left: p.pos.left, top: p.pos.top, opacity: stage>=4? 1:0, transform: stage>=4? 'none':'translateY(8px)' }}
          onMouseEnter={()=> handleProjectEnter(p.key)}
          onMouseLeave={handleProjectLeave}
        >
          <div className="project-title">{p.title}</div>
        </motion.div>
      ))}

      {/* Connection SVGs + animated particles using <path> and <circle> with animateMotion */}
      <svg className="connection-layer" width="100%" height="100%" viewBox={`0 0 ${rootRef.current? rootRef.current.clientWidth:1200} ${rootRef.current? rootRef.current.clientHeight:1000}`} preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="conn" x1="0" x2="1"><stop offset="0" stopColor="#C26C49" stopOpacity="1"/><stop offset="1" stopColor="#E8C3A8" stopOpacity="0.6"/></linearGradient>
        </defs>
        {activeLines.map((ln,i)=> (
          <g key={ln.key} className="conn-group">
            <path id={`p-${i}`} d={ln.d} fill="none" stroke={ hoveredProject? 'url(#conn)': 'rgba(255,255,255,0.06)'} strokeWidth={ hoveredProject? 2.6:1.2 } strokeLinecap="round" className={`conn-path ${hoveredProject? 'active':''}`} style={{ transition:'all 260ms ease' }} />
            {/* CSS motion-path traveler (offset-path) */}
            <circle r="4" fill="#C26C49" className="traveler" style={{ offsetPath: `path('${ln.d}')`, animationDuration: '1.6s' }} />
          </g>
        ))}
      </svg>

      <div className={`ecosystem-particles ${stage>0? 'visible':''} ${hoveredProject? 'active':''}`} aria-hidden>
        {[...Array(14)].map((_,i)=>(
          <span
            key={i}
            ref={el => particleRefs.current[i]=el}
            className={`eco-p ${nearbyParticles.includes(i)? 'nearby':''}`}
            style={{ left:`${6 + i*6}%`, top:`${10 + (i%5)*10}%`, animationDelay:`${i*0.18}s` }}
          />
        ))}
      </div>
    </section>
  )
}
