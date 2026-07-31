import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { navLinks } from '../../data/nav'

export default function Footer() {
  return (
    <footer className="relative border-t border-glass-border px-6 py-12 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center">
        <a href="#home" className="font-display text-xl font-bold">
          <span className="text-gradient">Aashish</span>.dev
        </a>

        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-text-muted">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="hover:text-cyan"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex gap-4">
          {[
            { Icon: FaGithub, href: 'https://github.com/', label: 'GitHub' },
            { Icon: FaLinkedin, href: 'https://linkedin.com/', label: 'LinkedIn' },
            { Icon: FaEnvelope, href: 'mailto:aashish@example.com', label: 'Email' },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="glass-panel flex h-10 w-10 items-center justify-center rounded-full text-text-muted hover:text-cyan"
            >
              <Icon />
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-1 text-xs text-text-faint">
          <p>© {new Date().getFullYear()} Aashish Chaudhary. All rights reserved.</p>
          <p>Designed &amp; Developed by Aashish Chaudhary</p>
        </div>
      </div>
    </footer>
  )
}
