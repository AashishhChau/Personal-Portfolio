import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`flex max-w-2xl flex-col gap-3 ${alignment}`}
    >
      {eyebrow && (
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-semibold sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-text-muted">{description}</p>
      )}
    </motion.div>
  )
}
