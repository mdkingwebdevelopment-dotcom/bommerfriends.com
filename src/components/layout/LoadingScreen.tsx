import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface Props {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: Props) {
  const [power, setPower] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setPower((p) => {
        if (p >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 600)
          return 100
        }
        return p + Math.random() * 8 + 2
      })
    }, 80)
    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#050510]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h2
        className="font-display text-2xl md:text-4xl text-cyan-400 neon-text mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        SQUAD POWER LEVEL
      </motion.h2>
      <motion.div
        className="w-64 md:w-96 h-4 rounded-full overflow-hidden border border-cyan-500/30"
        style={{ boxShadow: '0 0 20px rgba(0,245,255,0.4)' }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{
            width: `${Math.min(power, 100)}%`,
            background: 'linear-gradient(90deg, #7B2FFF, #00F5FF, #FF6B00)',
          }}
          transition={{ duration: 0.1 }}
        />
      </motion.div>
      <motion.p
        className="mt-4 font-display text-3xl text-white"
        key={Math.floor(power)}
      >
        {Math.min(Math.floor(power), 100)}%
      </motion.p>
      <p className="mt-2 text-sm text-gray-500 tracking-widest">INITIALIZING LEGEND...</p>
    </motion.div>
  )
}
