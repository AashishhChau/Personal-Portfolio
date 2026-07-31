import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-void"
        >
          <div className="font-mono text-sm text-text-muted">
            <span className="text-violet">const</span>{' '}
            <span className="text-cyan">developer</span> ={' '}
            <span className="text-pink">await</span> load()
            <span className="animate-caret text-text-muted">_</span>
          </div>
          <div className="h-1 w-48 overflow-hidden rounded-full bg-white/5">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-2/3 rounded-full bg-gradient-to-r from-violet via-blue to-cyan"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
