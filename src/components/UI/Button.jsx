import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Button({
  children,
  as: Tag = 'a',
  variant = 'solid',
  className = '',
  ...props
}) {
  const [ripples, setRipples] = useState([])

  const addRipple = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const id = Date.now()
    setRipples((r) => [
      ...r,
      { id, x: e.clientX - rect.left, y: e.clientY - rect.top },
    ])
    setTimeout(() => setRipples((r) => r.filter((rip) => rip.id !== id)), 600)
  }

  const base =
    'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold font-display transition-colors duration-200'
  const solid =
    'bg-gradient-to-r from-violet via-blue to-cyan text-white shadow-lg shadow-violet/20 hover:shadow-cyan/30'
  const outline =
    'glass-panel text-text-primary hover:border-cyan/50'

  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className="inline-block"
    >
      <Tag
        onClick={(e) => {
          addRipple(e)
          props.onClick?.(e)
        }}
        className={`${base} ${variant === 'solid' ? solid : outline} ${className}`}
        {...props}
      >
        {children}
        {ripples.map((r) => (
          <span
            key={r.id}
            className="pointer-events-none absolute rounded-full bg-white/40"
            style={{
              left: r.x,
              top: r.y,
              width: 10,
              height: 10,
              transform: 'translate(-50%, -50%)',
              animation: 'ripple 0.6s ease-out forwards',
            }}
          />
        ))}
      </Tag>
      <style>{`
        @keyframes ripple {
          to {
            width: 260px;
            height: 260px;
            opacity: 0;
          }
        }
      `}</style>
    </motion.div>
  )
}
