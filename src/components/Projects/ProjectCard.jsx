import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa'

const IMAGE_GRADIENTS = {
  queue: 'from-violet/40 via-blue/30 to-transparent',
  training: 'from-cyan/40 via-blue/30 to-transparent',
  portfolio: 'from-pink/40 via-violet/30 to-transparent',
}

export default function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: py * -8, y: px * 8 })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.2s ease-out',
      }}
      className="glass-panel group flex flex-col overflow-hidden rounded-2xl"
    >
      <div
        className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${IMAGE_GRADIENTS[project.image] || 'from-violet/30 to-cyan/20'} overflow-hidden`}
      >
        <div className="absolute inset-0 grid-overlay opacity-40" />
        <span className="absolute left-4 top-4 rounded-full bg-void/60 px-3 py-1 font-mono text-xs text-cyan">
          {project.category}
        </span>
        <span className="font-display text-2xl font-bold text-white/20 transition-transform duration-300 group-hover:scale-110">
          {project.title.split(' ').slice(0, 2).join(' ')}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-display text-lg font-semibold">{project.title}</h3>
        <p className="text-sm text-text-muted">{project.description}</p>
        <div className="mt-1 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-glass-border px-3 py-1 font-mono text-xs text-text-faint"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-4 flex gap-3">
          <a
            href={project.demo}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-violet to-cyan px-4 py-2 text-xs font-semibold text-white"
          >
            Live Demo <FaExternalLinkAlt size={11} />
          </a>
          <a
            href={project.github}
            className="glass-panel flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-text-primary"
          >
            <FaGithub /> GitHub
          </a>
        </div>
      </div>
    </motion.div>
  )
}
