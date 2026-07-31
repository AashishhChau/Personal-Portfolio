import { motion } from 'framer-motion'
import { services } from '../../data/services'
import SectionHeading from '../UI/SectionHeading'
import GlassCard from '../UI/GlassCard'

export default function Services() {
  return (
    <section id="services" className="relative px-6 py-24 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-16">
        <SectionHeading
          eyebrow="What I Do"
          title="Services"
          description="Where I can plug in and add value from day one."
        />

        <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="lg:col-span-1 sm:col-span-1"
            >
              <GlassCard className="flex h-full flex-col items-start gap-4 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet/20 to-cyan/20 text-xl text-cyan">
                  <service.icon />
                </div>
                <h3 className="font-display text-base font-semibold">{service.title}</h3>
                <p className="text-sm text-text-muted">{service.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
