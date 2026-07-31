import { motion } from 'framer-motion'
import { FaGraduationCap, FaCode, FaRocket, FaBrain, FaSearch, FaHeart } from 'react-icons/fa'
import SectionHeading from '../UI/SectionHeading'
import GlassCard from '../UI/GlassCard'

const points = [
  {
    icon: FaGraduationCap,
    title: 'BSc in Computing Graduate',
    text: 'Grounded in core computer science fundamentals, from data structures to software engineering practice.',
  },
  {
    icon: FaCode,
    title: 'Passionate MERN Stack Developer',
    text: 'Comfortable across the full stack — from React interfaces to Node.js APIs and database design.',
  },
  {
    icon: FaRocket,
    title: 'Scalable Web Applications',
    text: 'Interested in how apps hold up under real usage — clean architecture over quick hacks.',
  },
  {
    icon: FaBrain,
    title: 'Fast Learner',
    text: 'Picks up new tools and frameworks quickly, and enjoys the process of learning in public.',
  },
  {
    icon: FaSearch,
    title: 'Seeking Opportunities',
    text: 'Looking for an internship or junior developer role to grow inside a real engineering team.',
  },
  {
    icon: FaHeart,
    title: 'Real-World Problem Solver',
    text: 'Most motivated by projects that solve a concrete problem for a real person, like a clinic queue.',
  },
]

export default function About() {
  return (
    <section id="about" className="relative px-6 py-24 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-16">
        <SectionHeading
          eyebrow="About Me"
          title="The developer behind the code"
          description="A quick look at where I've been, what I'm good at, and what I'm looking for next."
        />

        <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1, ease: 'easeOut' }}
            >
              <GlassCard className="flex h-full flex-col gap-4 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet/20 to-cyan/20 text-xl text-cyan">
                  <p.icon />
                </div>
                <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                <p className="text-sm text-text-muted">{p.text}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
