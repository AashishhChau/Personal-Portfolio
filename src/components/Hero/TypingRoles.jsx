import { useEffect, useState } from 'react'

const ROLES = ['MERN Stack Developer', 'React Developer', 'Backend Developer', 'Problem Solver']

export default function TypingRoles() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const currentRole = ROLES[roleIndex]
    const speed = deleting ? 40 : 80
    const pause = 1400

    if (!deleting && text === currentRole) {
      const t = setTimeout(() => setDeleting(true), pause)
      return () => clearTimeout(t)
    }

    if (deleting && text === '') {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % ROLES.length)
      return
    }

    const t = setTimeout(() => {
      setText((prev) =>
        deleting ? currentRole.slice(0, prev.length - 1) : currentRole.slice(0, prev.length + 1)
      )
    }, speed)
    return () => clearTimeout(t)
  }, [text, deleting, roleIndex])

  return (
    <span className="font-mono text-lg text-cyan sm:text-xl">
      {text}
      <span className="animate-caret">|</span>
    </span>
  )
}
