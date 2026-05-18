import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { MEME_POOL, TAMIL_DIALOGUES } from '../../data/squad'
import { useKonami } from '../../hooks/useKonami'
import { useGameStore } from '../../store/gameStore'

export function EasterEggs() {
  const [toast, setToast] = useState<string | null>(null)
  const { setKonamiUnlocked, toggleDarkAnimeMode, darkAnimeMode, konamiUnlocked } =
    useGameStore()

  const showRandom = useCallback(() => {
    const pool = [...MEME_POOL, ...TAMIL_DIALOGUES]
    setToast(pool[Math.floor(Math.random() * pool.length)])
    setTimeout(() => setToast(null), 4000)
  }, [])

  useKonami(() => {
    setKonamiUnlocked(true)
    toggleDarkAnimeMode()
    showRandom()
  })

  useEffect(() => {
    const idle = setTimeout(showRandom, 120000)
    return () => clearTimeout(idle)
  }, [showRandom])

  useEffect(() => {
    if (darkAnimeMode) document.documentElement.classList.add('dark-anime')
    else document.documentElement.classList.remove('dark-anime')
  }, [darkAnimeMode])

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: '-50%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-24 left-1/2 z-[9000] glass px-6 py-3 rounded-xl max-w-sm text-center text-sm"
        >
          {toast}
        </motion.div>
      )}
      {konamiUnlocked && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed bottom-2 left-1/2 -translate-x-1/2 text-[10px] text-red-500/50 tracking-widest z-40"
        >
          ◈ DARK MODE UNLOCKED ◈
        </motion.p>
      )}
    </AnimatePresence>
  )
}
