import React, { useEffect, useMemo, useRef, useState } from 'react'

const PHI = (1 + Math.sqrt(5)) / 2

// Regular Icosahedron vertices normalized
const RAW_VERTS = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map(([x, y, z]) => {
  const len = Math.hypot(x, y, z)
  return [x / len, y / len, z / len]
})

const EDGES = []
for (let i = 0; i < RAW_VERTS.length; i += 1) {
  for (let j = i + 1; j < RAW_VERTS.length; j += 1) {
    const d = Math.hypot(
      RAW_VERTS[i][0] - RAW_VERTS[j][0],
      RAW_VERTS[i][1] - RAW_VERTS[j][1],
      RAW_VERTS[i][2] - RAW_VERTS[j][2]
    )
    if (d < 1.15) EDGES.push([i, j])
  }
}

export function OrbitalCanvas({ lang, theme }) {
  const canvasRef = useRef(null)
  const projectedBeaconsRef = useRef([])
  const dragRef = useRef({
    dragging: false,
    lastX: 0,
    lastY: 0,
    rotY: 0.45,
    rotX: 0.25,
    velY: 0.0045,
    velX: 0.0012,
  })

  const beacons = useMemo(
    () =>
      lang === 'fr'
        ? [
          {
            id: 'iw3',
            code: '01 // PROJET PHARE',
            label: 'IW3 Event Manager',
            detail: '1er Prix Hackathon Fantasma 2025 · Billetterie & QR Check-in',
            target: '#projects',
            color: '#ff6b4a',
            pos: [1.35, 0.45, 0.55],
          },
          {
            id: 'vipp',
            code: '02 // PRODUCTION',
            label: 'Vipp Digital Services',
            detail: 'Développeur Junior Temps plein · Outils commerciaux & Data',
            target: '#projects',
            color: '#2dd4bf',
            pos: [-1.25, 0.6, 0.65],
          },
          {
            id: 'devops',
            code: '03 // ARCHITECTURE',
            label: 'DevOps & Sécurité OWASP',
            detail: 'Certifiée IBM DevOps (2025) & ASIN Sécurité Web (2024)',
            target: '#expertise',
            color: '#f4b942',
            pos: [0.2, 1.38, -0.55],
          },
          {
            id: 'eneam',
            code: '04 // EXCELLENCE',
            label: 'Major UAC-ENEAM (1re/70)',
            detail: 'Licence Informatique de Gestion · Moyenne 15,65/20',
            target: '#journey',
            color: '#818cf8',
            pos: [-0.95, -1.05, -0.45],
          },
          {
            id: 'contact',
            code: '05 // DISPONIBLE',
            label: 'Cotonou / Abomey-Calavi',
            detail: 'Français C1 · Anglais C1 (EF SET) · Prête à collaborer',
            target: '#contact',
            color: '#ff6b4a',
            pos: [1.05, -0.95, -0.5],
          },
        ]
      : [
          {
            id: 'iw3',
            code: '01 // FLAGSHIP BUILD',
            label: 'IW3 Event Manager',
            detail: '1st Prize Fantasma Hackathon 2025 · Ticketing & QR Check-in',
            target: '#projects',
            color: '#ff6b4a',
            pos: [1.35, 0.45, 0.55],
          },
          {
            id: 'vipp',
            code: '02 // PRODUCTION',
            label: 'Vipp Digital Services',
            detail: 'Full-Time Junior Developer · Business Tools & Data',
            target: '#projects',
            color: '#2dd4bf',
            pos: [-1.25, 0.6, 0.65],
          },
          {
            id: 'devops',
            code: '03 // ARCHITECTURE',
            label: 'DevOps & OWASP Security',
            detail: 'IBM DevOps Certified (2025) & ASIN AppSec (2024)',
            target: '#expertise',
            color: '#f4b942',
            pos: [0.2, 1.38, -0.55],
          },
          {
            id: 'eneam',
            code: '04 // DISTINCTION',
            label: 'UAC-ENEAM Valedictorian (1st/70)',
            detail: 'B.Sc. Management Information Systems · 15.65/20 GPA',
            target: '#journey',
            color: '#818cf8',
            pos: [-0.95, -1.05, -0.45],
          },
          {
            id: 'contact',
            code: '05 // AVAILABLE',
            label: 'Cotonou / Abomey-Calavi',
            detail: 'French C1 · English C1 (EF SET) · Open to collaborate',
            target: '#contact',
            color: '#ff6b4a',
              pos: [1.05, -0.95, -0.5],
          },
        ],
    [lang]
  )

  const [selectedIndex, setSelectedIndex] = useState(0)
  const activeBeacon = beacons[selectedIndex] || beacons[0]

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    let rafId = null
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const rotate3D = ([x, y, z], rx, ry) => {
      // Rotate Y
      const cosY = Math.cos(ry)
      const sinY = Math.sin(ry)
      const x1 = x * cosY - z * sinY
      const z1 = x * sinY + z * cosY
      // Rotate X
      const cosX = Math.cos(rx)
      const sinX = Math.sin(rx)
      const y2 = y * cosX - z1 * sinX
      const z2 = y * sinX + z1 * cosX
      return [x1, y2, z2]
    }

    const render = () => {
      const rect = canvas.parentElement.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      const cx = w / 2
      const cy = (h - 54) / 2
      const scale = Math.min(w, h) * 0.25

      ctx.clearRect(0, 0, w, h)

      const state = dragRef.current
      if (!state.dragging && !reducedMotion) {
        state.rotY += state.velY
        state.rotX += state.velX * 0.3
        state.velY += (0.0042 - state.velY) * 0.03
        state.velX *= 0.95
      }

      // Draw orbital rings
      ctx.save()
      ctx.translate(cx, cy)
      ctx.strokeStyle = theme === 'dark' ? 'rgba(255,255,255,0.07)' : 'rgba(18,19,22,0.09)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.ellipse(0, 0, scale * 1.48, scale * 0.62, 0.28, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.ellipse(0, 0, scale * 1.32, scale * 0.52, -0.45, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()

      // Project core icosahedron
      const projVerts = RAW_VERTS.map((v) => {
        const [rx, ry, rz] = rotate3D(v, state.rotX, state.rotY)
        const perspective = 3.4 / (3.4 - rz)
        return {
          x: cx + rx * scale * perspective,
          y: cy + ry * scale * perspective,
          z: rz,
        }
      })

      // Draw edges
      EDGES.forEach(([a, b]) => {
        const pa = projVerts[a]
        const pb = projVerts[b]
        const depthAlpha = Math.max(0.1, (pa.z + pb.z + 2) / 4) * 0.45
        ctx.strokeStyle =
          theme === 'dark'
            ? `rgba(255, 107, 74, ${depthAlpha})`
            : `rgba(217, 78, 47, ${depthAlpha})`
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.moveTo(pa.x, pa.y)
        ctx.lineTo(pb.x, pb.y)
        ctx.stroke()
      })

      // Draw core vertices
      projVerts.forEach((p) => {
        const r = p.z > 0 ? 3 : 2
        ctx.fillStyle =
          p.z > 0
            ? theme === 'dark'
              ? '#f6f4ef'
              : '#121316'
            : 'rgba(150,155,170,0.35)'
        ctx.beginPath()
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
        ctx.fill()
      })

      // Project & draw interactive orbital beacons
      const nextProjected = beacons.map((b, idx) => {
        const [rx, ry, rz] = rotate3D(b.pos, state.rotX, state.rotY)
        const perspective = 3.4 / (3.4 - rz)
        const px = cx + rx * scale * perspective
        const py = cy + ry * scale * perspective
        return { ...b, idx, x: px, y: py, z: rz }
      })

      // Sort back-to-front
      const sorted = [...nextProjected].sort((a, b) => a.z - b.z)
      sorted.forEach((node) => {
        const isSelected = node.idx === selectedIndex
        const radius = isSelected ? 11 : 7.5

        // Connector line to center
        ctx.strokeStyle = isSelected
          ? node.color
          : theme === 'dark'
          ? 'rgba(255,255,255,0.12)'
          : 'rgba(18,19,22,0.12)'
        ctx.lineWidth = isSelected ? 1.6 : 1
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(node.x, node.y)
        ctx.stroke()

        // Outer halo
        if (isSelected) {
          ctx.fillStyle = 'rgba(255, 107, 74, 0.22)'
          ctx.beginPath()
          ctx.arc(node.x, node.y, 20, 0, Math.PI * 2)
          ctx.fill()
        }

        // Node circle
        ctx.fillStyle = node.color
        ctx.beginPath()
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2)
        ctx.fill()

        // Label tag (clamped inside canvas bounds so it never clips on mobile or edges)
        ctx.font = '600 11px "JetBrains Mono", monospace'
        const labelText = `0${node.idx + 1} ${node.label}`
        const textWidth = ctx.measureText(labelText).width
        const boxW = textWidth + 14
        const boxH = 22
        let pillX = node.x + 14
        if (pillX + boxW > w - 10) {
          pillX = Math.max(10, node.x - 14 - boxW)
        }
        const pillY = Math.min(Math.max(38, node.y - 11), h - 96)

        ctx.fillStyle =
          theme === 'dark' ? 'rgba(13, 16, 23, 0.88)' : 'rgba(255, 255, 255, 0.92)'
        ctx.beginPath()
        if (ctx.roundRect) {
          ctx.roundRect(pillX, pillY, boxW, boxH, 6)
        } else {
          ctx.rect(pillX, pillY, boxW, boxH)
        }
        ctx.fill()

        ctx.strokeStyle = isSelected ? node.color : 'rgba(150,155,170,0.3)'
        ctx.lineWidth = 1
        ctx.stroke()

        ctx.fillStyle = theme === 'dark' ? '#f6f4ef' : '#121316'
        ctx.fillText(labelText, pillX + 7, pillY + 14.5)
      })

      projectedBeaconsRef.current = nextProjected
      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [beacons, theme, selectedIndex])

  const handlePointerDown = (e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const clickY = e.clientY - rect.top

    // Check if user clicked near a beacon
    let hit = null
    let bestDist = 36
    projectedBeaconsRef.current.forEach((b) => {
      const dist = Math.hypot(b.x - clickX, b.y - clickY)
      if (dist < bestDist) {
        bestDist = dist
        hit = b
      }
    })

    if (hit) {
      setSelectedIndex(hit.idx)
      return
    }

    dragRef.current.dragging = true
    dragRef.current.lastX = e.clientX
    dragRef.current.lastY = e.clientY
  }

  const handlePointerMove = (e) => {
    if (!dragRef.current.dragging) return
    const dx = e.clientX - dragRef.current.lastX
    const dy = e.clientY - dragRef.current.lastY
    dragRef.current.rotY += dx * 0.007
    dragRef.current.rotX += dy * 0.007
    dragRef.current.velY = dx * 0.001
    dragRef.current.velX = dy * 0.001
    dragRef.current.lastX = e.clientX
    dragRef.current.lastY = e.clientY
  }

  const handlePointerUp = () => {
    dragRef.current.dragging = false
  }

  const jumpToTarget = () => {
    const el = document.querySelector(activeBeacon.target)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div
      className="orbital-stage-box"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      <div className="orbital-hint mono">
        <span>
          <i className="fa-solid fa-hand-pointer" aria-hidden="true" />{' '}
          {lang === 'fr'
            ? 'Glisser pour pivoter · Cliquer un nœud'
            : 'Drag to orbit · Click any node'}
        </span>
        <span>3D // SYSTEM CORE</span>
      </div>

      <canvas
        ref={canvasRef}
        className="orbital-canvas"
        aria-label={
          lang === 'fr'
            ? 'Visualisation 3D interactive de l’univers technique de Murielle Bokossa'
            : 'Interactive 3D visualization of Murielle Bokossa’s technical universe'
        }
      />

      <div className="orbital-inspector" onPointerDown={(e) => e.stopPropagation()}>
        <div className="inspector-meta">
          <span className="mono">{activeBeacon.code}</span>
          <strong>{activeBeacon.label}</strong>
          <small>{activeBeacon.detail}</small>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <button
            type="button"
            className="pill-btn mono"
            onClick={() => setSelectedIndex((prev) => (prev + 1) % beacons.length)}
            aria-label={lang === 'fr' ? 'Nœud suivant' : 'Next node'}
            style={{ border: '1px solid var(--ink-border-strong)' }}
          >
            ↻
          </button>
          <button type="button" className="inspector-jump" onClick={jumpToTarget}>
            {lang === 'fr' ? 'Explorer →' : 'Explore →'}
          </button>
        </div>
      </div>
    </div>
  )
}
