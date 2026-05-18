import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { SQUAD_MEMBERS } from '../../data/squad'

export function UltimateCinematic() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const handler = () => {
      setShow(true)
      setTimeout(() => setShow(false), 2500)
    }
    window.addEventListener('squad-ultimate', handler)
    return () => window.removeEventListener('squad-ultimate', handler)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.h2
            className="font-display text-3xl md:text-5xl text-center neon-text text-yellow-400 mb-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
          >
            நாங்க 5 பேரு — ULTIMATE!
          </motion.h2>
          <div className="flex gap-4 flex-wrap justify-center px-4">
            {SQUAD_MEMBERS.map((m, i) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.15 }}
                className="w-16 h-16 rounded-full border-2 overflow-hidden"
                style={{ borderColor: m.theme.primary, boxShadow: `0 0 30px ${m.theme.glow}` }}
              >
                <img src={m.avatar} alt="" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
          <motion.p
            className="mt-8 text-cyan-400 font-display tracking-widest"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            GLITCH MONSTER OBLITERATED
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
