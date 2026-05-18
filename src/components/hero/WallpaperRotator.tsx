import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const WALLPAPERS = [
  'linear-gradient(135deg, #0a0a2e 0%, #1a0a3e 40%, #0a1a3e 100%)',
  'linear-gradient(135deg, #1a0505 0%, #2e0a1a 40%, #0a1a2e 100%)',
  'linear-gradient(135deg, #050a1a 0%, #0a2e2e 40%, #1a0a2e 100%)',
  'linear-gradient(135deg, #1a1a05 0%, #2e1a0a 40%, #0a0a2e 100%)',
]

export function WallpaperRotator() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % WALLPAPERS.length), 10000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
          className="absolute inset-0"
          style={{ background: WALLPAPERS[index] }}
        />
      </AnimatePresence>
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(123,47,255,0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(0,245,255,0.2) 0%, transparent 50%)`,
        }}
      />
    </div>
  )
}
