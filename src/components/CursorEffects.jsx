import { useEffect, useRef } from 'react'
import './CursorEffects.css'

const SPARKLE_CLASSES = [
  'cursor-sparkle-chartreuse',
  'cursor-sparkle-vermilion',
  'cursor-sparkle-paper',
]

const MAX_SPARKLES = 18
const MAX_RIPPLES = 6

function CursorEffects() {
  const layerRef = useRef(null)
  const spotlightRef = useRef(null)
  const ringRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (reducedMotion) return

    const layer = layerRef.current
    if (!layer) return

    const finePointer = window.matchMedia('(pointer: fine)').matches
    const timeouts = new Set()

    // Water ripple click effect
    const handlePointerDown = (event) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return

      const existingRipples = layer.querySelectorAll('.water-ripple-origin')
      if (existingRipples.length >= MAX_RIPPLES) {
        existingRipples[0].remove()
      }

      const ripple = document.createElement('div')
      ripple.className = 'water-ripple-origin'
      ripple.style.left = `${event.clientX}px`
      ripple.style.top = `${event.clientY}px`

      const distortion = document.createElement('span')
      distortion.className = 'water-ripple-distortion'

      const ring1 = document.createElement('span')
      ring1.className = 'water-ripple-ring'

      const ring2 = document.createElement('span')
      ring2.className = 'water-ripple-ring water-ripple-ring-2'

      const ring3 = document.createElement('span')
      ring3.className = 'water-ripple-ring water-ripple-ring-3'

      ripple.append(distortion, ring1, ring2, ring3)
      layer.appendChild(ripple)

      const timer = window.setTimeout(() => {
        ripple.remove()
        timeouts.delete(timer)
      }, 1100)
      timeouts.add(timer)
    }

    window.addEventListener('pointerdown', handlePointerDown, { passive: true })

    // Desktop pointer-only cursor, spotlight, and sparkle trail
    let rafId = null
    let targetX = -500
    let targetY = -500
    let currentX = -500
    let currentY = -500
    let lastSparkleTime = 0
    let lastSparkleX = -500
    let lastSparkleY = -500
    let isPointerVisible = false

    const spotlight = spotlightRef.current
    const ring = ringRef.current
    const dot = dotRef.current

    const spawnSparkle = (x, y) => {
      const existingSparkles = layer.querySelectorAll('.cursor-sparkle')
      if (existingSparkles.length >= MAX_SPARKLES) {
        existingSparkles[0].remove()
      }

      const sparkle = document.createElement('span')
      const colorClass =
        SPARKLE_CLASSES[Math.floor(Math.random() * SPARKLE_CLASSES.length)]
      const size = (2.8 + Math.random() * 3.4).toFixed(1)
      const opacity = (0.55 + Math.random() * 0.4).toFixed(2)
      const dx = ((Math.random() - 0.5) * 18).toFixed(1)
      const dy = (4 + Math.random() * 14).toFixed(1)

      sparkle.className = `cursor-sparkle ${colorClass}`
      sparkle.style.left = `${x}px`
      sparkle.style.top = `${y}px`
      sparkle.style.width = `${size}px`
      sparkle.style.height = `${size}px`
      sparkle.style.setProperty('--sparkle-opacity', opacity)
      sparkle.style.setProperty('--dx', `${dx}px`)
      sparkle.style.setProperty('--dy', `${dy}px`)

      layer.appendChild(sparkle)

      const timer = window.setTimeout(() => {
        sparkle.remove()
        timeouts.delete(timer)
      }, 680)
      timeouts.add(timer)
    }

    const animateCursor = () => {
      currentX += (targetX - currentX) * 0.22
      currentY += (targetY - currentY) * 0.22

      if (ring) {
        ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`
      }
      if (dot) {
        dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
      }
      if (spotlight) {
        spotlight.style.setProperty('--spot-x', `${currentX}px`)
        spotlight.style.setProperty('--spot-y', `${currentY}px`)
      }

      rafId = window.requestAnimationFrame(animateCursor)
    }

    const handlePointerMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return

      targetX = event.clientX
      targetY = event.clientY

      if (!isPointerVisible) {
        isPointerVisible = true
        currentX = targetX
        currentY = targetY
        spotlight?.classList.add('cursor-spotlight-active')
        ring?.classList.add('custom-cursor-visible')
        dot?.classList.add('custom-cursor-visible')
      }

      const targetEl =
        event.target instanceof Element
          ? event.target.closest('a, button, [role="button"]')
          : null
      if (targetEl) {
        ring?.classList.add('custom-cursor-hover')
      } else {
        ring?.classList.remove('custom-cursor-hover')
      }

      const now = performance.now()
      const dist = Math.hypot(targetX - lastSparkleX, targetY - lastSparkleY)
      if (now - lastSparkleTime > 28 && dist > 6) {
        lastSparkleTime = now
        lastSparkleX = targetX
        lastSparkleY = targetY
        spawnSparkle(targetX, targetY)
      }
    }

    const handlePointerLeave = () => {
      isPointerVisible = false
      spotlight?.classList.remove('cursor-spotlight-active')
      ring?.classList.remove('custom-cursor-visible', 'custom-cursor-hover')
      dot?.classList.remove('custom-cursor-visible')
    }

    if (finePointer) {
      window.addEventListener('pointermove', handlePointerMove, {
        passive: true,
      })
      document.addEventListener('mouseleave', handlePointerLeave)
      rafId = window.requestAnimationFrame(animateCursor)
    }

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown)
      if (finePointer) {
        window.removeEventListener('pointermove', handlePointerMove)
        document.removeEventListener('mouseleave', handlePointerLeave)
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
      timeouts.forEach((timer) => window.clearTimeout(timer))
      timeouts.clear()
    }
  }, [])

  return (
    <div ref={layerRef} className="cursor-effects-layer" aria-hidden="true">
      <div ref={spotlightRef} className="cursor-spotlight" />
      <div ref={ringRef} className="custom-cursor-ring" />
      <div ref={dotRef} className="custom-cursor-dot" />
    </div>
  )
}

export default CursorEffects
