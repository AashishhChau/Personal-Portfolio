import { motion } from 'framer-motion'
import { FaReact, FaNodeJs } from 'react-icons/fa'
import { SiMongodb, SiExpress, SiTailwindcss } from 'react-icons/si'

const ORBIT_ICONS = [
  { Icon: FaReact, color: '#61dafb' },
  { Icon: SiMongodb, color: '#4db33d' },
  { Icon: SiExpress, color: '#e2e8f0' },
  { Icon: FaNodeJs, color: '#83cd29' },
  { Icon: SiTailwindcss, color: '#22d3ee' },
]

export default function TechOrbit() {
  return (
    <div className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
      {/* Orbit rings */}
      <div className="absolute inset-0 rounded-full border border-glass-border" />
      <div className="absolute inset-6 rounded-full border border-glass-border" />

      {/* Glow behind avatar */}
      <div className="absolute h-40 w-40 rounded-full bg-linear-to-br from-violet/40 via-blue/30 to-cyan/30 blur-2xl sm:h-52 sm:w-52" />

      {/* Avatar placeholder */}
      <div className="glass-panel relative z-10 flex h-40 w-40 items-center justify-center rounded-full text-5xl font-display font-bold text-gradient sm:h-52 sm:w-52">
        AC
      </div>

      {/* Rotating icon ring */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        {ORBIT_ICONS.map(({ Icon, color }, i) => {
          const angle = (360 / ORBIT_ICONS.length) * i
          return (
            <div
              key={i}
              className="absolute left-1/2 top-1/2 h-10 w-10"
              style={{
                transform: `rotate(${angle}deg) translate(0, -128px)`,
              }}
            >
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                className="glass-panel flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-lg"
                style={{ color }}
              >
                <Icon />
              </motion.div>
            </div>
          )
        })}
      </motion.div>
    </div>
  )
}
