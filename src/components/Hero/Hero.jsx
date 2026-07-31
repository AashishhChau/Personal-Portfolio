import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight, FaDownload } from 'react-icons/fa'
import TypingRoles from './TypingRoles'
import TechOrbit from './TechOrbit'
import Button from '../UI/Button'

const socials = [
  { Icon: FaGithub, href: 'https://github.com/AashishhChau/', label: 'GitHub' },
  { Icon: FaLinkedin, href: 'https://www.linkedin.com/in/chaudharyaashish/', label: 'LinkedIn' },
  { Icon: FaEnvelope, href: 'mailto:tharuaashish0123@gmail.com', label: 'Email' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28 pb-16 sm:px-10"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-6"
        >
          <motion.span
            variants={item}
            className="w-fit rounded-full border border-glass-border bg-glass px-4 py-1.5 font-mono text-xs text-text-muted"
          >
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-cyan align-middle" />
            Open to internship & junior developer roles
          </motion.span>

          <motion.h1 variants={item} className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="text-gradient">Aashish Chaudhary</span>
          </motion.h1>

          <motion.div variants={item} className="h-8">
            <TypingRoles />
          </motion.div>

          <motion.p variants={item} className="max-w-xl text-text-muted">
            I build modern, scalable, responsive web applications using MongoDB,
            Express.js, React, Node.js, Tailwind CSS, and MySQL.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-4 pt-2">
            <Button href="#projects" onClick={(e) => {
              e.preventDefault()
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
            }}>
              View Projects <FaArrowRight />
            </Button>
            <Button href="/resume.pdf" variant="outline" download>
              Download Resume <FaDownload />
            </Button>
            <Button href="#contact" variant="outline" onClick={(e) => {
              e.preventDefault()
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
            }}>
              Contact Me
            </Button>
          </motion.div>

          <motion.div variants={item} className="flex gap-4 pt-2">
            {socials.map(({ Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                whileHover={{ y: -4, color: 'var(--color-cyan)' }}
                className="glass-panel flex h-11 w-11 items-center justify-center rounded-full text-lg text-text-muted"
              >
                <Icon />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
        >
          <TechOrbit />
        </motion.div>
      </div>
    </section>
  )
}
