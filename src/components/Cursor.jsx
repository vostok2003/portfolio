import React, { useEffect, useRef } from 'react'

export default function Cursor(){
  const cursorRef = useRef()
  const glowRef = useRef()

  useEffect(()=>{
    const cursor = cursorRef.current
    const glow = glowRef.current
    let mouseX = 0, mouseY = 0
    let posX = 0, posY = 0

    function onMove(e){
      mouseX = e.clientX
      mouseY = e.clientY
      cursor.style.transform = `translate3d(${mouseX - 8}px, ${mouseY - 8}px, 0)`
    }

    function loop(){
      posX += (mouseX - posX) * 0.12
      posY += (mouseY - posY) * 0.12
      if(glow) glow.style.transform = `translate3d(${posX - 60}px, ${posY - 60}px, 0)`
      // magnetic elements
      const magnets = document.querySelectorAll('.magnetic')
      magnets.forEach(el=>{
        const rect = el.getBoundingClientRect()
        const cx = rect.left + rect.width/2
        const cy = rect.top + rect.height/2
        const dx = mouseX - cx
        const dy = mouseY - cy
        const dist = Math.sqrt(dx*dx+dy*dy)
        const max = 160
        const strength = Math.max(0, (max - dist)/max)
        const tx = dx * 0.06 * strength
        const ty = dy * 0.06 * strength
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`
      })

      requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove)
    requestAnimationFrame(loop)
    return ()=> window.removeEventListener('mousemove', onMove)
  },[])

  return (
    <>
      <div ref={glowRef} className="cursor-glow" />
      <div ref={cursorRef} className="custom-cursor" />
    </>
  )
}
