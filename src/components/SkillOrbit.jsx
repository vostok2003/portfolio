import React, { useState } from 'react'

const CLUSTERS = [
  { name: 'Frontend', items: ['React','Next.js','Tailwind','JavaScript'], pos: { left: '50%', top: '8%' } },
  { name: 'Backend', items: ['Node.js','Express','REST','Socket.io'], pos: { left: '86%', top: '50%' } },
  { name: 'DB & Cloud', items: ['MongoDB','Firebase','Docker','AWS'], pos: { left: '50%', top: '92%' } },
  { name: 'AI & Tooling', items: ['OpenAI','Gemini','Prompting','Copilot'], pos: { left: '14%', top: '50%' } }
]

export default function SkillOrbit(){
  const [hovered, setHovered] = useState(null)

  return (
    <div className="skill-orbit-outer">
      <div className="orbit-background" aria-hidden />
      <div className="orbit-center">ENGINEERING STACK</div>

      {CLUSTERS.map((c, idx)=> (
        <div
          key={c.name}
          className={`cluster ${hovered===c.name? 'is-hovered':''}`}
          style={{ left: c.pos.left, top: c.pos.top }}
          onMouseEnter={() => setHovered(c.name)}
          onMouseLeave={() => setHovered(null)}
        >
          <div className="cluster-ring" />
          <div className="cluster-bubble">
            <div className="cluster-title">{c.name}</div>
            <div className="cluster-items">
              {c.items.map(it=> (<span key={it} className="chip">{it}</span>))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

