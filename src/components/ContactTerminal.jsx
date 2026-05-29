import React, { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LOGS = [
  '> establishing secure connection...',
  '> loading github repositories...',
  '> syncing linkedin profile...',
  '> communication channel ready...'
]

export default function ContactTerminal(){
  const [lines, setLines] = useState([])
  const [copied, setCopied] = useState(null)
  const [visibleToast, setVisibleToast] = useState(false)
  const [closing, setClosing] = useState(false)
  const [showCTA, setShowCTA] = useState(false)
  const [blink, setBlink] = useState(false)
  const timeoutRef = useRef()

  useEffect(()=>{
    let i=0
    function next(){
      if(i<LOGS.length){
        setLines(l=>[...l, LOGS[i]])
        i++
        setTimeout(next, 700)
      }
    }
    next()
    return ()=> clearTimeout(timeoutRef.current)
  },[])

  function copyToClipboard(label, text){
    try{
      navigator.clipboard.writeText(text)
      setCopied(label)
      setVisibleToast(true)
      clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(()=> setVisibleToast(false), 1800)
    }catch(e){
      // fallback
      setVisibleToast(true)
      timeoutRef.current = setTimeout(()=> setVisibleToast(false), 1800)
    }
  }

  function downloadCV(){
    // open direct download for Google Drive file
    const DRIVE_FILE_ID = '1Gke474BOQtcSU3sWd4yG2fU3bfa0qZyO'
    const downloadUrl = `https://drive.google.com/uc?export=download&id=${DRIVE_FILE_ID}`
    window.open(downloadUrl, '_blank', 'noopener')
    // small confirmation toast
    setVisibleToast(true)
    setCopied('CV')
    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(()=> setVisibleToast(false), 1600)
  }

  function handleCloseSequence(){
    if(closing) return
    setClosing(true)
    // append closing logs
    setLines(l=>[...l, '> closing connection...'])
    // blink cursor for a moment
    setBlink(true)
    setTimeout(()=> setBlink(false), 600)
    // after brief pause, reveal CTA
    setTimeout(()=>{
      setShowCTA(true)
      setClosing(false)
    }, 900)
  }

  const CONTACTS = [
    { id:'email', label:'Email', value:'harshitgumber420@gmail.com', hint:'mailto:harshitgumber420@gmail.com' },
    { id:'phone', label:'Phone', value:'951812836', hint:'tel:+91951812836' },
    { id:'github', label:'GitHub', value:'github.com/vostok2003', hint:'https://github.com/vostok2003' },
    { id:'linkedin', label:'LinkedIn', value:'linkedin.com/in/harshit-harshit-12590b1b3', hint:'https://linkedin.com/in/harshit-harshit-12590b1b3' }
  ]

  return (
    <section className="contact-outer contact-upgraded">
      <motion.div className={`terminal ${closing? 'closing':''}`} initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.8 }}>
        {lines.map((t,idx)=>(<div key={idx} className="term-line">{t}</div>))}
        <div className={`term-line hint ${blink? 'blink':''}`}>Type `connect &lt;service&gt;` to open</div>

        <div className="terminal-controls">
          <button className="btn transparent" onClick={handleCloseSequence}>Disconnect</button>
        </div>
        <AnimatePresence>
          {showCTA && (
            <motion.div className="contact-cta" initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:8 }} transition={{ duration:0.36 }}>
              <div className="cta-inner">
                <div className="cta-text">Connection closed. Want my CV or to send an email?</div>
                <div className="cta-actions">
                  <a className="btn primary" href={`https://drive.google.com/file/d/1Gke474BOQtcSU3sWd4yG2fU3bfa0qZyO/view?usp=drive_link`} target="_blank" rel="noreferrer">View CV</a>
                  <button className="btn transparent" onClick={downloadCV}>Download CV</button>
                  <a className="btn transparent" href={`mailto:harshitgumber420@gmail.com`}>Email</a>
                </div>
              </div>
              <div className="cta-dot" aria-hidden></div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="contact-cards">
        <AnimatePresence>
          {CONTACTS.map((c, i)=> (
            <motion.div key={c.id} className="contact-card contact-up" initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:10 }} transition={{ delay: i*0.08, duration:0.48 }}>
              <div className="protocol">[{c.label.toUpperCase()}]</div>
              <div className="value">{c.value}</div>
              <div className="contact-actions">
                <button className="btn transparent" onClick={()=> copyToClipboard(c.label, c.value)}>Copy</button>
                <a className="btn primary" href={c.hint} target="_blank" rel="noreferrer">Open</a>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {visibleToast && (
          <motion.div className="copy-toast" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:8 }} transition={{ duration:0.28 }}>Copied {copied}</motion.div>
        )}
      </AnimatePresence>

      
    </section>
  )
}
