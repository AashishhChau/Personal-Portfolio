import { motion } from 'framer-motion'
import { skillGroups } from '../../data/skills'
import SectionHeading from '../UI/SectionHeading'
import GlassCard from '../UI/GlassCard'

function SkillBar({ skill }) {
  const Icon = skill.icon
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-sm">
        <span className="flex items-center gap-2 text-text-primary">
          <Icon className="text-cyan" /> {skill.name}
        </span>
        <span className="font-mono text-text-faint">{skill.level}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-violet via-blue to-cyan"
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-24 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-16">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I reach for"
          description="A working toolkit built through consistent, hands-on practice across the stack."
        />

        <div className="grid w-full gap-6 lg:grid-cols-2">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
            >
              <GlassCard className="flex h-full flex-col gap-6 p-6">
                <h3 className={`w-fit bg-gradient-to-r ${group.accent} bg-clip-text font-display text-lg font-semibold text-transparent`}>
                  {group.title}
                </h3>
                <div className="flex flex-col gap-4">
                  {group.skills.map((skill) => (
                    <SkillBar key={skill.name} skill={skill} />
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
