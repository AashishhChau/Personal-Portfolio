import { motion } from 'framer-motion'
import { experience } from '../../data/experience'
import SectionHeading from '../UI/SectionHeading'
import GlassCard from '../UI/GlassCard'

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-24 sm:px-10">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-16">
        <SectionHeading
          eyebrow="Journey"
          title="Experience so far"
          description="Less a resume, more a running log of how I got here."
        />

        <div className="relative w-full">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-violet via-blue to-cyan sm:left-1/2" />

          <div className="flex flex-col gap-10">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className={`relative flex flex-col gap-4 pl-12 sm:w-1/2 sm:pl-0 ${
                  i % 2 === 0 ? 'sm:pr-10 sm:text-right sm:self-start' : 'sm:pl-10 sm:self-end'
                }`}
              >
                <span
                  className={
                    i % 2 === 0
                      ? 'absolute left-2.5 top-1.5 h-3 w-3 rounded-full bg-cyan shadow-[0_0_0_4px_rgba(34,211,238,0.15)] sm:left-auto sm:-right-1.5'
                      : 'absolute left-2.5 top-1.5 h-3 w-3 rounded-full bg-cyan shadow-[0_0_0_4px_rgba(34,211,238,0.15)] sm:-left-1.5'
                  }
                />
                <GlassCard hover={false} className="p-5">
                  <span className="font-mono text-xs uppercase tracking-widest text-cyan">
                    {exp.period}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold">{exp.title}</h3>
                  <p className="text-sm text-text-faint">{exp.org}</p>
                  <p className="mt-2 text-sm text-text-muted">{exp.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
