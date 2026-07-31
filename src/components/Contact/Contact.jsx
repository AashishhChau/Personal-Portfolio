import { useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa'
import SectionHeading from '../UI/SectionHeading'
import GlassCard from '../UI/GlassCard'

const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

const inputClass =
  'w-full rounded-xl border border-glass-border bg-white/[0.03] px-4 py-3 text-sm text-text-primary placeholder:text-text-faint focus:border-cyan/50 focus:outline-none transition-colors'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      if (EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID') {
        // EmailJS isn't configured yet — simulate success so the UI can be reviewed.
        await new Promise((r) => setTimeout(r, 900))
      } else {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, EMAILJS_PUBLIC_KEY)
      }
      setStatus('sent')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="relative px-6 py-24 sm:px-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-16">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's build something together"
          description="Have a role, a project, or just want to say hi? My inbox is open."
        />

        <div className="grid w-full gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col gap-4">
            {[
              { Icon: FaEnvelope, label: 'Email', value: 'tharuaashish0123@gmail.com', href: 'mailto:tharuaashish0123@gmail.com' },
              { Icon: FaLinkedin, label: 'LinkedIn', value: 'Aashish Chaudhary', href: 'https://www.linkedin.com/in/chaudharyaashish/' },
              { Icon: FaGithub, label: 'GitHub', value: 'Aashish Chaudhary', href: 'https://github.com/AashishhChau/' },
              { Icon: FaMapMarkerAlt, label: 'Location', value: 'Kathmandu, Nepal', href: null },
            ].map(({ Icon, label, value, href }) => (
              <GlassCard key={label} hover={false} className="flex items-center gap-4 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-violet/20 to-cyan/20 text-lg text-cyan">
                  <Icon />
                </div>
                <div>
                  <p className="text-xs text-text-faint">{label}</p>
                  {href ? (
                    <a href={href} className="text-sm text-text-primary hover:text-cyan">
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm text-text-primary">{value}</p>
                  )}
                </div>
              </GlassCard>
            ))}
          </div>

          <GlassCard hover={false} className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={inputClass}
                />
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Your email"
                  className={inputClass}
                />
              </div>
              <input
                required
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Subject"
                className={inputClass}
              />
              <textarea
                required
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Your message"
                rows={5}
                className={`${inputClass} resize-none`}
              />

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet via-blue to-cyan px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet/20 disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending…' : 'Send Message'}
                <FaPaperPlane className={status === 'sending' ? 'animate-pulse' : ''} />
              </motion.button>

              {status === 'sent' && (
                <p className="text-sm text-cyan">Message sent — I'll get back to you soon.</p>
              )}
              {status === 'error' && (
                <p className="text-sm text-pink">
                  Something went wrong. Try emailing me directly instead.
                </p>
              )}
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
