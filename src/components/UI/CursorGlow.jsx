import { useEffect, useRef } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'

export default function CursorGlow() {
  const ref = useRef(null)
  const isTouch = useMediaQuery('(pointer: coarse)')
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    if (isTouch || prefersReducedMotion) return
    const el = ref.current
    if (!el) return

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let raf = null

    const move = (e) => {
      x = e.clientX
      y = e.clientY
      if (!raf) {
        raf = requestAnimationFrame(() => {
          el.style.transform = `translate3d(${x - 200}px, ${y - 200}px, 0)`
          raf = null
        })
      }
    }

    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [isTouch, prefersReducedMotion])

  if (isTouch || prefersReducedMotion) return null

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed left-0 top-0 -z-[5] h-[400px] w-[400px] rounded-full opacity-40 blur-[90px] transition-opacity duration-300"
      style={{
        background:
          'radial-gradient(circle, rgba(139,92,246,0.35), rgba(34,211,238,0.15) 45%, transparent 70%)',
      }}
      aria-hidden="true"
    />
  )
}
