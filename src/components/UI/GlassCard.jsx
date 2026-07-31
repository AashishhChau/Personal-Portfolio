import { motion } from 'framer-motion'

export default function GlassCard({ children, className = '', hover = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -6, borderColor: 'rgba(139,92,246,0.4)' } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={`glass-panel rounded-2xl ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}
