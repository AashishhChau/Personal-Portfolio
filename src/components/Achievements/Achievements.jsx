import { useState } from 'react'
import { motion } from 'framer-motion'
import { useCountUp } from '../../hooks/useCountUp'
import GlassCard from '../UI/GlassCard'

const stats = [
  { id: 'projects', label: 'Projects Completed', value: 12, suffix: '+' },
  { id: 'tech', label: 'Technologies Learned', value: 18, suffix: '+' },
  { id: 'repos', label: 'GitHub Repositories', value: 25, suffix: '+' },
  { id: 'hours', label: 'Hours of Coding', value: 1200, suffix: '+' },
]

function StatCard({ stat, started }) {
  const value = useCountUp(stat.value, { start: started })
  return (
    <GlassCard className="flex flex-col items-center gap-2 p-8 text-center">
      <span className="font-display text-4xl font-bold text-gradient sm:text-5xl">
        {value}
        {stat.suffix}
      </span>
      <span className="text-sm text-text-muted">{stat.label}</span>
    </GlassCard>
  )
}

export default function Achievements() {
  const [started, setStarted] = useState(false)

  return (
    <section className="relative px-6 py-24 sm:px-10">
      <motion.div
        onViewportEnter={() => setStarted(true)}
        viewport={{ once: true, amount: 0.5 }}
        className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat) => (
          <StatCard key={stat.id} stat={stat} started={started} />
        ))}
      </motion.div>
    </section>
  )
}
