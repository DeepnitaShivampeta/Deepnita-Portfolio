import { useEffect, useRef } from 'react'
import './PocketGalaxy.css'

const STAR_COUNT = 2400
const ARMS = 4

function createStarfield() {
  const stars = []

  for (let i = 0; i < STAR_COUNT; i++) {
    const roll = Math.random()
    let radius
    let armAngle
    let spread
    let size
    let band

    if (roll < 0.2) {
      radius = Math.pow(Math.random(), 1.75) * 0.24
      armAngle = Math.random() * Math.PI * 2
      spread = 0.08 * radius
      size = 0.95 + Math.random() * 1.9
      band = 'core'
    } else if (roll < 0.84) {
      const armIndex = i % ARMS
      const t = Math.pow(Math.random(), 0.9)
      radius = 0.14 + t * 1.05
      const twist = radius * 4.2
      armAngle =
        (armIndex / ARMS) * Math.PI * 2 +
        twist +
        (Math.random() - 0.5) * (0.28 + radius * 0.24)
      spread = (Math.random() - 0.5) * (0.055 + (1 - t) * 0.065)
      size = 0.7 + Math.random() * 1.45
      band = armIndex % 2 === 0 ? 'armA' : 'armB'
    } else {
      radius = 0.4 + Math.random() * 1.15
      armAngle = Math.random() * Math.PI * 2
      spread = (Math.random() - 0.5) * 0.58
      size = 0.55 + Math.random() * 1.05
      band = 'halo'
    }

    const bx = Math.cos(armAngle) * radius
    const bz = Math.sin(armAngle) * radius
    const by = spread

    stars.push({
      bx,
      by,
      bz,
      x: bx,
      y: by,
      z: bz,
      vx: 0,
      vy: 0,
      vz: 0,
      size,
      band,
      twinkleOffset: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.75 + Math.random() * 1.6,
      depthShade: 0.45 + Math.random() * 0.55,
    })
  }

  return stars
}

function getPalette(isDark) {
  if (isDark) {
    return {
      bg: '#0c090a',
      bgFade: 'rgba(12, 9, 10, 0.24)',
      coreGlowInner: 'rgba(255, 240, 206, 0.34)',
      coreGlowMid: 'rgba(217, 123, 95, 0.14)',
      coreGlowOuter: 'rgba(168, 123, 160, 0)',
      wellGlow: 'rgba(223, 176, 89, 0.24)',
      alphaScale: 0.92,
      colors: {
        core: [255, 243, 214],
        armA: [217, 123, 95],
        armB: [176, 138, 196],
        halo: [92, 178, 184],
      },
    }
  }

  return {
    bg: '#f6f1e7',
    bgFade: 'rgba(246, 241, 231, 0.28)',
    coreGlowInner: 'rgba(196, 146, 58, 0.18)',
    coreGlowMid: 'rgba(184, 92, 66, 0.08)',
    coreGlowOuter: 'rgba(184, 92, 66, 0)',
    wellGlow: 'rgba(184, 92, 66, 0.16)',
    alphaScale: 0.58,
    colors: {
      core: [26, 21, 18],
      armA: [184, 92, 66],
      armB: [34, 102, 107],
      halo: [109, 71, 102],
    },
  }
}

function PocketGalaxy({ theme = 'dark' }) {
  const canvasRef = useRef(null)
  const themeRef = useRef(theme)

  useEffect(() => {
    themeRef.current = theme
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const stars = createStarfield()
    let width = 0
    let height = 0
    let dpr = 1
    let rafId = null
    let lastTime = performance.now()
    let spinAngle = 0

    const pointer = {
      down: false,
      nx: 0,
      ny: 0,
      targetTiltX: 0.52,
      targetTiltY: 0,
      tiltX: 0.52,
      tiltY: 0,
      pullStrength: 0,
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const palette = getPalette(themeRef.current === 'dark')
      ctx.fillStyle = palette.bg
      ctx.fillRect(0, 0, width, height)
    }

    resize()
    window.addEventListener('resize', resize)

    const handlePointerMove = (e) => {
      const nx = (e.clientX / Math.max(1, width)) * 2 - 1
      const ny = (e.clientY / Math.max(1, height)) * 2 - 1
      pointer.nx = Math.max(-1, Math.min(1, nx))
      pointer.ny = Math.max(-1, Math.min(1, ny))
      pointer.targetTiltY = pointer.nx * 0.34
      pointer.targetTiltX = 0.52 + pointer.ny * 0.24
    }

    const handlePointerDown = (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return
      const target = e.target instanceof Element ? e.target : null
      if (
        target &&
        target.closest(
          'a, button, input, textarea, select, [role="tab"], .koi-pond-stage'
        )
      ) {
        return
      }
      handlePointerMove(e)
      pointer.down = true
    }

    const handlePointerUp = () => {
      pointer.down = false
    }

    const handlePointerLeave = () => {
      pointer.down = false
      pointer.targetTiltX = 0.52
      pointer.targetTiltY = 0
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('pointerup', handlePointerUp, { passive: true })
    document.addEventListener('mouseleave', handlePointerLeave)

    const renderFrame = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      const isDark = themeRef.current === 'dark'
      const palette = getPalette(isDark)

      if (pointer.pullStrength > 0.04 && !reducedMotion) {
        ctx.fillStyle = palette.bgFade
      } else {
        ctx.fillStyle = palette.bg
      }
      ctx.fillRect(0, 0, width, height)

      pointer.tiltX += (pointer.targetTiltX - pointer.tiltX) * 0.05
      pointer.tiltY += (pointer.targetTiltY - pointer.tiltY) * 0.05
      const pullTarget = pointer.down ? 1 : 0
      pointer.pullStrength += (pullTarget - pointer.pullStrength) * 0.1

      if (!reducedMotion) {
        spinAngle += dt * (0.095 + pointer.pullStrength * 0.28)
      }

      const cx = width * 0.5
      const cy = height * 0.5
      const scale = Math.max(width, height) * 0.44
      const cosSpin = Math.cos(spinAngle)
      const sinSpin = Math.sin(spinAngle)
      const cosX = Math.cos(pointer.tiltX)
      const sinX = Math.sin(pointer.tiltX)
      const cosY = Math.cos(pointer.tiltY)
      const sinY = Math.sin(pointer.tiltY)

      // Ambient galactic core glow
      const glowRadius = scale * (0.66 + pointer.pullStrength * 0.15)
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowRadius)
      coreGrad.addColorStop(0, palette.coreGlowInner)
      coreGrad.addColorStop(0.32, palette.coreGlowMid)
      coreGrad.addColorStop(1, palette.coreGlowOuter)
      ctx.fillStyle = coreGrad
      ctx.fillRect(0, 0, width, height)

      const wellX = pointer.nx * 0.95
      const wellY = pointer.ny * 0.72

      if (pointer.pullStrength > 0.06) {
        const wx = cx + pointer.nx * width * 0.46
        const wy = cy + pointer.ny * height * 0.42
        const wGrad = ctx.createRadialGradient(wx, wy, 0, wx, wy, scale * 0.36)
        wGrad.addColorStop(0, palette.wellGlow)
        wGrad.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = wGrad
        ctx.fillRect(0, 0, width, height)
      }

      const timeSec = now * 0.001
      const invZBase = 2.65

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]

        const rx = s.bx * cosSpin - s.bz * sinSpin
        const rz = s.bx * sinSpin + s.bz * cosSpin
        const ry = s.by

        if (pointer.pullStrength > 0.01 && !reducedMotion) {
          const dx = wellX - s.x
          const dy = wellY - s.y
          const dz = -s.z
          const distSq = dx * dx + dy * dy + dz * dz + 0.09
          const force = (0.012 * pointer.pullStrength) / Math.sqrt(distSq)
          s.vx += dx * force - dy * force * 0.2
          s.vy += dy * force + dx * force * 0.2
          s.vz += dz * force * 0.65
        }

        const spring = pointer.down ? 0.022 : 0.08
        const damping = pointer.down ? 0.86 : 0.78
        s.vx = (s.vx + (rx - s.x) * spring) * damping
        s.vy = (s.vy + (ry - s.y) * spring) * damping
        s.vz = (s.vz + (rz - s.z) * spring) * damping

        s.x += s.vx
        s.y += s.vy
        s.z += s.vz

        const tyX = s.x * cosY + s.z * sinY
        const tyZ = -s.x * sinY + s.z * cosY
        const txY = s.y * cosX - tyZ * sinX
        const txZ = s.y * sinX + tyZ * cosX

        const perspective = invZBase / (invZBase + txZ)
        const sx = cx + tyX * scale * perspective
        const sy = cy + txY * scale * perspective

        if (sx < -6 || sx > width + 6 || sy < -6 || sy > height + 6) continue

        const twinkle =
          0.74 + 0.26 * Math.sin(timeSec * s.twinkleSpeed + s.twinkleOffset)
        const alphaBase =
          s.band === 'core' ? 0.9 : s.band === 'halo' ? 0.52 : 0.8
        const alpha = Math.min(
          1,
          alphaBase *
            palette.alphaScale *
            s.depthShade *
            twinkle *
            (0.65 + perspective * 0.35)
        )
        const [r, g, b] = palette.colors[s.band]
        const radius = Math.max(0.75, s.size * perspective * 1.15)

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(sx, sy, radius, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame)
      }
    }

    rafId = window.requestAnimationFrame(renderFrame)

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', handlePointerUp)
      document.removeEventListener('mouseleave', handlePointerLeave)
    }
  }, [])

  return (
    <div className="pocket-galaxy-bg" aria-hidden="true">
      <canvas ref={canvasRef} className="pocket-galaxy-canvas" />
    </div>
  )
}

export default PocketGalaxy
