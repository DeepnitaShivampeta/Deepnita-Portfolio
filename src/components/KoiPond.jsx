import { useEffect, useRef, useState } from 'react'
import './KoiPond.css'

const KOI_PATTERNS = [
  {
    body: '#f4efe6',
    fin: 'rgba(244, 239, 230, 0.72)',
    spots: [
      { idx: 1, color: '#d45a3b', r: 0.92 },
      { idx: 3, color: '#d45a3b', r: 0.85 },
      { idx: 5, color: '#c44d30', r: 0.65 },
    ],
  },
  {
    body: '#d8b25a',
    fin: 'rgba(235, 206, 130, 0.68)',
    spots: [{ idx: 2, color: '#e9cc7f', r: 0.72 }],
  },
  {
    body: '#f0e9df',
    fin: 'rgba(240, 233, 223, 0.7)',
    spots: [
      { idx: 1, color: '#d65d3d', r: 0.88 },
      { idx: 3, color: '#1f2326', r: 0.82 },
      { idx: 4, color: '#d65d3d', r: 0.7 },
    ],
  },
  {
    body: '#d96941',
    fin: 'rgba(240, 175, 138, 0.65)',
    spots: [
      { idx: 2, color: '#f7f1e6', r: 0.85 },
      { idx: 4, color: '#f7f1e6', r: 0.72 },
    ],
  },
  {
    body: '#2a3038',
    fin: 'rgba(130, 148, 166, 0.58)',
    spots: [
      { idx: 1, color: '#e8e2d8', r: 0.65 },
      { idx: 3, color: '#d45a3b', r: 0.78 },
    ],
  },
  {
    body: '#f5efe6',
    fin: 'rgba(245, 239, 230, 0.7)',
    spots: [
      { idx: 2, color: '#c85033', r: 0.9 },
      { idx: 5, color: '#22262b', r: 0.6 },
    ],
  },
  {
    body: '#e3bf6d',
    fin: 'rgba(245, 224, 168, 0.66)',
    spots: [{ idx: 3, color: '#c6733b', r: 0.7 }],
  },
]

function createKoiList(width, height) {
  return KOI_PATTERNS.map((pattern, i) => {
    const scale = 0.78 + (i % 3) * 0.14 + Math.random() * 0.08
    const segLen = 7.5 * scale
    const angle = Math.random() * Math.PI * 2
    const x = width * (0.15 + Math.random() * 0.7)
    const y = height * (0.2 + Math.random() * 0.6)
    const spine = Array.from({ length: 10 }, (_, j) => ({
      x: x - Math.cos(angle) * j * segLen,
      y: y - Math.sin(angle) * j * segLen,
    }))
    return {
      pattern,
      scale,
      segLen,
      angle,
      speed: 38 + Math.random() * 24,
      baseSpeed: 38 + Math.random() * 24,
      turnRate: 0,
      phase: Math.random() * Math.PI * 2,
      target: null,
      spine,
    }
  })
}

function createFireflies(width, height) {
  return Array.from({ length: 18 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 12,
    vy: (Math.random() - 0.5) * 10,
    r: 1.3 + Math.random() * 1.9,
    phase: Math.random() * Math.PI * 2,
  }))
}

function drawLilyPad(ctx, x, y, r, rotation, hasLotus, isDark, time) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rotation + Math.sin(time * 0.35 + x * 0.01) * 0.04)

  // Soft shadow underneath pad
  ctx.fillStyle = isDark ? 'rgba(0, 10, 16, 0.42)' : 'rgba(22, 68, 60, 0.18)'
  ctx.beginPath()
  ctx.arc(4, 6, r, 0.28, Math.PI * 2 - 0.28)
  ctx.lineTo(4, 6)
  ctx.closePath()
  ctx.fill()

  // Pad gradient
  const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.2, r * 0.1, 0, 0, r)
  if (isDark) {
    grad.addColorStop(0, '#3e7351')
    grad.addColorStop(1, '#1d3c2b')
  } else {
    grad.addColorStop(0, '#6ca97a')
    grad.addColorStop(1, '#3d744d')
  }

  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.arc(0, 0, r, 0.28, Math.PI * 2 - 0.28)
  ctx.lineTo(0, 0)
  ctx.closePath()
  ctx.fill()

  // Subtle leaf veins
  ctx.strokeStyle = isDark ? 'rgba(130, 195, 145, 0.22)' : 'rgba(218, 245, 222, 0.38)'
  ctx.lineWidth = 1
  for (let i = 0; i < 6; i++) {
    const a = 0.6 + (i / 5) * (Math.PI * 2 - 1.2)
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(Math.cos(a) * r * 0.88, Math.sin(a) * r * 0.88)
    ctx.stroke()
  }

  // Optional pink lotus blossom
  if (hasLotus) {
    const petals = 8
    for (let p = 0; p < petals; p++) {
      const a = (p / petals) * Math.PI * 2
      ctx.save()
      ctx.rotate(a)
      ctx.fillStyle = isDark ? '#e694b4' : '#ef9cb8'
      ctx.beginPath()
      ctx.ellipse(r * 0.26, 0, r * 0.26, r * 0.11, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
    ctx.fillStyle = isDark ? '#f7d58b' : '#f2c14e'
    ctx.beginPath()
    ctx.arc(0, 0, r * 0.13, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.restore()
}

function drawKoi(ctx, koi, isDark, time) {
  const { spine, pattern, scale } = koi
  const widths = [6.2, 8.6, 9.2, 8.4, 7.0, 5.5, 4.1, 2.9, 1.9, 1.2].map(
    (w) => w * scale
  )

  const shadowOffsetX = isDark ? 6 : 12
  const shadowOffsetY = isDark ? 10 : 14

  // Shadow pass
  ctx.save()
  ctx.fillStyle = isDark ? 'rgba(2, 10, 14, 0.34)' : 'rgba(28, 76, 68, 0.15)'
  for (let i = 0; i < spine.length; i++) {
    ctx.beginPath()
    ctx.arc(
      spine[i].x + shadowOffsetX,
      spine[i].y + shadowOffsetY,
      widths[i] * 0.92,
      0,
      Math.PI * 2
    )
    ctx.fill()
  }
  ctx.restore()

  // Pectoral fins behind body
  const pNode = spine[2]
  const pPrev = spine[1]
  const finAngle = Math.atan2(pPrev.y - pNode.y, pPrev.x - pNode.x)
  const finFlutter = Math.sin(time * 3.8 + koi.phase) * 0.18
  ctx.save()
  ctx.translate(pNode.x, pNode.y)
  ctx.fillStyle = pattern.fin
  for (const side of [-1, 1]) {
    ctx.save()
    ctx.rotate(finAngle + side * (1.28 + finFlutter))
    ctx.beginPath()
    ctx.ellipse(9 * scale, 0, 10 * scale, 4.2 * scale, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }
  ctx.restore()

  // Tail fin
  const tail = spine[spine.length - 1]
  const tailPrev = spine[spine.length - 2]
  const tailAngle = Math.atan2(tail.y - tailPrev.y, tail.x - tailPrev.x)
  const tailWag = Math.sin(time * 7 + koi.phase) * 0.22
  ctx.save()
  ctx.translate(tail.x, tail.y)
  ctx.rotate(tailAngle + tailWag)
  ctx.fillStyle = pattern.fin
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.quadraticCurveTo(9 * scale, -8 * scale, 16 * scale, -5.5 * scale)
  ctx.quadraticCurveTo(10 * scale, 0, 16 * scale, 5.5 * scale)
  ctx.quadraticCurveTo(9 * scale, 8 * scale, 0, 0)
  ctx.fill()
  ctx.restore()

  // Body segments
  ctx.fillStyle = pattern.body
  for (let i = spine.length - 1; i >= 0; i--) {
    ctx.beginPath()
    ctx.arc(spine[i].x, spine[i].y, widths[i], 0, Math.PI * 2)
    ctx.fill()
  }

  // Markings / spots
  for (const spot of pattern.spots) {
    const pt = spine[spot.idx]
    ctx.fillStyle = spot.color
    ctx.beginPath()
    ctx.arc(pt.x, pt.y, widths[spot.idx] * spot.r, 0, Math.PI * 2)
    ctx.fill()
  }

  // Tiny eyes
  const head = spine[0]
  const neck = spine[1]
  const hAngle = Math.atan2(head.y - neck.y, head.x - neck.x)
  ctx.fillStyle = '#181818'
  for (const side of [-1, 1]) {
    const ex = head.x + Math.cos(hAngle + side * 0.72) * (widths[0] * 0.68)
    const ey = head.y + Math.sin(hAngle + side * 0.72) * (widths[0] * 0.68)
    ctx.beginPath()
    ctx.arc(ex, ey, 1.35 * scale, 0, Math.PI * 2)
    ctx.fill()
  }
}

function KoiPond({ theme = 'dark' }) {
  const canvasRef = useRef(null)
  const stageRef = useRef(null)
  const [pondOverride, setPondOverride] = useState(null)
  const pondMode = pondOverride ?? theme
  const modeRef = useRef(pondMode)

  useEffect(() => {
    modeRef.current = pondMode
  }, [pondMode])

  useEffect(() => {
    const canvas = canvasRef.current
    const stage = stageRef.current
    if (!canvas || !stage) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = null
    let lastTime = performance.now()

    let kois = []
    let fireflies = []
    const ripples = []

    const resize = () => {
      const rect = stage.getBoundingClientRect()
      width = Math.max(1, Math.floor(rect.width))
      height = Math.max(1, Math.floor(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      if (kois.length === 0) {
        kois = createKoiList(width, height)
        fireflies = createFireflies(width, height)
      }
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(stage)
    resize()

    const spawnRipple = (x, y) => {
      ripples.push({ x, y, r: 6, maxR: 135, alpha: 0.72 })
      if (ripples.length > 10) ripples.shift()

      // Nearby koi gently curve toward the ripple
      for (const koi of kois) {
        const dx = x - koi.spine[0].x
        const dy = y - koi.spine[0].y
        if (Math.hypot(dx, dy) < 280) {
          koi.target = { x, y, life: 2.8 }
          koi.speed = koi.baseSpeed * 1.65
        }
      }
    }

    const handlePointerDown = (e) => {
      const rect = stage.getBoundingClientRect()
      spawnRipple(e.clientX - rect.left, e.clientY - rect.top)
    }

    stage.addEventListener('pointerdown', handlePointerDown)

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      const t = now * 0.001
      const isDark = modeRef.current === 'dark'

      // Water backdrop gradient
      const bgGrad = ctx.createLinearGradient(0, 0, width, height)
      if (isDark) {
        bgGrad.addColorStop(0, '#071821')
        bgGrad.addColorStop(0.55, '#0b2530')
        bgGrad.addColorStop(1, '#081b24')
      } else {
        bgGrad.addColorStop(0, '#dceee8')
        bgGrad.addColorStop(0.5, '#c4dfd7')
        bgGrad.addColorStop(1, '#b6d6cc')
      }
      ctx.fillStyle = bgGrad
      ctx.fillRect(0, 0, width, height)

      // Atmospheric light feature (Moon at night / Sunlight caustics by day)
      if (isDark) {
        const mx = width * 0.76
        const my = height * 0.28
        const moonGlow = ctx.createRadialGradient(mx, my, 4, mx, my, 130)
        moonGlow.addColorStop(0, 'rgba(235, 240, 232, 0.22)')
        moonGlow.addColorStop(0.45, 'rgba(182, 212, 216, 0.09)')
        moonGlow.addColorStop(1, 'rgba(0, 0, 0, 0)')
        ctx.fillStyle = moonGlow
        ctx.fillRect(0, 0, width, height)

        // Rippling moon reflection bars
        ctx.fillStyle = 'rgba(240, 244, 236, 0.28)'
        for (let i = 0; i < 8; i++) {
          const barW = (34 - Math.abs(i - 3.5) * 6.5) + Math.sin(t * 1.4 + i) * 6
          const barY = my - 24 + i * 7.5
          const barX = mx - barW / 2 + Math.cos(t * 1.1 + i * 0.8) * 3
          ctx.fillRect(barX, barY, Math.max(8, barW), 2)
        }
      } else {
        // Gentle daylight caustic arcs
        ctx.strokeStyle = 'rgba(255, 253, 246, 0.26)'
        ctx.lineWidth = 2
        for (let i = 0; i < 5; i++) {
          const cx = width * (0.2 + i * 0.16) + Math.sin(t * 0.4 + i) * 18
          const cy = height * (0.3 + (i % 2) * 0.35) + Math.cos(t * 0.35 + i) * 14
          const cr = 48 + Math.sin(t * 0.6 + i * 1.3) * 12
          ctx.beginPath()
          ctx.arc(cx, cy, cr, 0, Math.PI * 2)
          ctx.stroke()
        }
      }

      // Update & draw koi fish
      for (const koi of kois) {
        if (!reducedMotion) {
          koi.speed += (koi.baseSpeed - koi.speed) * 0.025
          if (koi.target) {
            koi.target.life -= dt
            const dx = koi.target.x - koi.spine[0].x
            const dy = koi.target.y - koi.spine[0].y
            const dist = Math.hypot(dx, dy)
            if (dist < 28 || koi.target.life <= 0) {
              koi.target = null
            } else {
              const desired = Math.atan2(dy, dx)
              let diff = desired - koi.angle
              while (diff > Math.PI) diff -= Math.PI * 2
              while (diff < -Math.PI) diff += Math.PI * 2
              koi.angle += Math.max(-0.045, Math.min(0.045, diff * 0.07))
            }
          } else {
            koi.turnRate += (Math.random() - 0.5) * 0.008
            koi.turnRate = Math.max(-0.022, Math.min(0.022, koi.turnRate * 0.96))
            koi.angle += koi.turnRate
          }

          // Gentle soft boundary steering
          const margin = 52
          const head = koi.spine[0]
          if (
            head.x < margin ||
            head.x > width - margin ||
            head.y < margin ||
            head.y > height - margin
          ) {
            const toCenter = Math.atan2(height * 0.5 - head.y, width * 0.5 - head.x)
            let diff = toCenter - koi.angle
            while (diff > Math.PI) diff -= Math.PI * 2
            while (diff < -Math.PI) diff += Math.PI * 2
            koi.angle += diff * 0.04
          }

          const sway = Math.sin(t * 4.4 + koi.phase) * 0.015
          head.x += Math.cos(koi.angle + sway) * koi.speed * dt
          head.y += Math.sin(koi.angle + sway) * koi.speed * dt

          // Follow-the-leader spine kinematics
          for (let i = 1; i < koi.spine.length; i++) {
            const prev = koi.spine[i - 1]
            const curr = koi.spine[i]
            const dx = curr.x - prev.x
            const dy = curr.y - prev.y
            const dist = Math.hypot(dx, dy) || 1
            curr.x = prev.x + (dx / dist) * koi.segLen
            curr.y = prev.y + (dy / dist) * koi.segLen
          }
        }

        drawKoi(ctx, koi, isDark, t)
      }

      // Floating lily pads & lotus blooms
      drawLilyPad(ctx, width * 0.12, height * 0.24, 34, 0.4, false, isDark, t)
      drawLilyPad(ctx, width * 0.1, height * 0.78, 28, -0.7, true, isDark, t)
      drawLilyPad(ctx, width * 0.89, height * 0.76, 30, 1.9, false, isDark, t)
      if (width > 640) {
        drawLilyPad(ctx, width * 0.83, height * 0.82, 22, 2.6, true, isDark, t)
      }

      // Expanding tap ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]
        rp.r += 72 * dt
        rp.alpha -= 0.42 * dt
        if (rp.alpha <= 0 || rp.r > rp.maxR) {
          ripples.splice(i, 1)
          continue
        }
        ctx.strokeStyle = isDark
          ? `rgba(220, 236, 238, ${rp.alpha.toFixed(3)})`
          : `rgba(255, 253, 246, ${(rp.alpha * 0.95).toFixed(3)})`
        ctx.lineWidth = 1.4
        ctx.beginPath()
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2)
        ctx.stroke()

        if (rp.r > 16) {
          ctx.strokeStyle = isDark
            ? `rgba(186, 218, 222, ${(rp.alpha * 0.5).toFixed(3)})`
            : `rgba(34, 102, 107, ${(rp.alpha * 0.25).toFixed(3)})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.arc(rp.x, rp.y, rp.r - 14, 0, Math.PI * 2)
          ctx.stroke()
        }
      }

      // Soft night fireflies (dark mode only)
      if (isDark) {
        for (const f of fireflies) {
          if (!reducedMotion) {
            f.x += f.vx * dt
            f.y += f.vy * dt
            if (f.x < 0 || f.x > width) f.vx *= -1
            if (f.y < 0 || f.y > height) f.vy *= -1
          }
          const pulse = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.8 + f.phase))
          const fGrad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 5)
          fGrad.addColorStop(0, `rgba(248, 228, 168, ${pulse.toFixed(3)})`)
          fGrad.addColorStop(1, 'rgba(248, 228, 168, 0)')
          ctx.fillStyle = fGrad
          ctx.beginPath()
          ctx.arc(f.x, f.y, f.r * 5, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      stage.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [])

  const isNight = pondMode === 'dark'

  return (
    <div className={`koi-pond-card ${isNight ? 'is-night' : 'is-day'}`}>
      <div className="koi-pond-header">
        <div className="koi-pond-meta">
          <span className="koi-pond-title">
            {isNight ? 'KOI POND AT NIGHT' : 'KOI POND BY DAY'}
          </span>
          <span className="koi-pond-sub">Tap the water &middot; Motion</span>
        </div>

        <button
          type="button"
          className="koi-pond-mode-toggle"
          onClick={() =>
            setPondOverride((prev) => {
              const current = prev ?? theme
              return current === 'dark' ? 'light' : 'dark'
            })
          }
          aria-label={isNight ? 'Preview Day Pond' : 'Preview Night Pond'}
        >
          <span>{isNight ? '☀ Day Pond' : '☾ Night Pond'}</span>
        </button>
      </div>

      <div
        ref={stageRef}
        className="koi-pond-stage"
        role="img"
        aria-label="Interactive Koi Pond canvas. Tap or click anywhere on the water to create ripples that attract the swimming koi."
      >
        <canvas ref={canvasRef} className="koi-pond-canvas" />
        <div className="koi-pond-hint" aria-hidden="true">
          Tap the water to send ripples
        </div>
      </div>
    </div>
  )
}

export default KoiPond
