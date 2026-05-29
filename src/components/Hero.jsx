import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LINES = [
  'Building Realtime Systems',
  'Designing Backend Architectures',
  'Engineering AI Workflows',
  'Creating Multiplayer Experiences',
  'Optimizing Developer Flows'
]

export default function Hero(){
  const [index, setIndex] = useState(0)
  const [threadsActive, setThreadsActive] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(()=>{
    const t = setInterval(()=> setIndex(i=> (i+1)%LINES.length), 2500)
    return ()=> clearInterval(t)
  },[])

  useEffect(()=>{
    function check(){
      setIsMobile(window.innerWidth <= 900)
    }
    check()
    window.addEventListener('resize', check)
    return ()=> window.removeEventListener('resize', check)
  },[])

  const textMotion = {
    initial: { opacity:0, y:40, filter: 'blur(12px)' },
    animate: { opacity:1, y:0, filter: 'blur(0px)' },
    exit: { opacity:0, y:-40, filter: 'blur(12px)' },
    transition: { duration:0.8, ease:[0.22,1,0.36,1] }
  }

  return (
    <div className="hero-centered">
      <div className="hero-main">
        <motion.div className="hero-name" initial={{ scale: 0.98 }} animate={{ scale: [0.98, 1.04, 1] }} transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }} whileHover={{ scale: 1.02 }}>
          {Array.from('Harshit').map((ch, i)=> (
            <motion.span
              key={i}
              className="hero-letter glow"
              initial={{ y: 18, opacity: 0, scale: 0.92 }}
              animate={{ y:0, opacity:1, scale: 1 }}
              transition={{ delay: i * 0.04 + 0.05, duration: 0.48, ease: [0.22,1,0.36,1] }}
              style={{ animationDelay: `${i * 0.04 + 0.28}s` }}
            >
              {ch}
            </motion.span>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.h1 key={index} className="hero-rotating-large" {...textMotion}>
            {LINES[index]}
          </motion.h1>
        </AnimatePresence>

        <motion.div className="hero-sub" initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.6 }}>
          <div className="sub-text">Full Stack & Backend Engineer — realtime systems, AI workflows, scalable backends</div>
        </motion.div>
      </div>

      <div className="hero-bg">
        <motion.div className="floating-blob" animate={{ scale: [1,1.12,1], x: [0,30,0], y: [0,-20,0] }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }} />
        {/* render heavy threads only on desktop */}
        {!isMobile ? (
          <svg className={`hero-threads ${threadsActive? 'active':''}`} viewBox="0 0 1200 480" xmlns="http://www.w3.org/2000/svg" aria-hidden
            onMouseEnter={()=> setThreadsActive(true)} onMouseMove={()=> setThreadsActive(true)} onMouseLeave={()=> setThreadsActive(false)}>
          <defs>
            <linearGradient id="g1" x1="0" x2="1">
              <stop offset="0%" stopColor="#C26C49" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#BD8869" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="g2" x1="0" x2="1">
              <stop offset="0%" stopColor="#E8C3A8" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#C26C49" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="g3" x1="0" x2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#F1D6C1" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          <g fill="none" strokeWidth="2">
            {Array.from({length:5}).map((_,i)=>{
              // deterministic pseudo-random offsets
              const r1 = Math.sin(i*13.7)*18
              const r2 = Math.cos(i*7.3)*22
              const startY = 20 + i*8 + (r1 % 12)
              const endY = 30 + (i*6) + (r2 % 18)
              const cp1x = 200 + (i*40)
              const cp1y = Math.max(10, startY + (r2%40) - 10)
              const cp2x = 600 + (i*30)
              const cp2y = Math.max(10, endY - (r1%30) + 6)
              const d = `M0 ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, 1200 ${endY}`
              const grad = i%3 === 0 ? 'url(#g1)' : i%3===1 ? 'url(#g2)' : 'url(#g3)'
              const delay = `${(i*0.9).toFixed(2)}s`
              const dur = `${12 + i*2}s`
              return (
                <g key={i} className={`thread-group thread-group-${i}`} style={{['--delay']: delay, ['--dur']: dur}}>
                  <path className={`thread thread-${i+1}`} stroke={grad} d={d} />
                </g>
              )
            })}

            <g className="thread-nodes" opacity="0.9">
              <circle cx="160" cy="60" r="6" fill="#F1D6C1" />
              <circle cx="540" cy="48" r="8" fill="#E8C3A8" />
              <circle cx="920" cy="72" r="6" fill="#BD8869" />
            </g>
          </g>
        </svg>
          </svg>
        ) : (
          <div className="hero-threads-mobile" aria-hidden>
            <svg viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="m1" x1="0" x2="1">
                  <stop offset="0%" stopColor="#C26C49" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#BD8869" stopOpacity="0.06" />
                </linearGradient>
              </defs>
              <g fill="none">
                <path d="M0 28 C140 0, 260 40, 420 28 C520 18, 600 36, 600 36" stroke="url(#m1)" strokeWidth="8" strokeLinecap="round" strokeOpacity="0.9" />
              </g>
            </svg>
          </div>
        )}
      </div>

      <div className="hero-scroll-indicator">
        <motion.div animate={{ y: [0,8,0] }} transition={{ duration:1.6, repeat: Infinity, ease: [0.22,1,0.36,1] }} className="scroll-dot" />
      </div>
    </div>
  )
}
