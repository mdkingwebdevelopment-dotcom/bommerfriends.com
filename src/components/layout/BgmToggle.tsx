import { motion } from 'framer-motion'
import { useAudio } from '../../hooks/useAudio'

export function BgmToggle() {
  const { muted, toggleMute } = useAudio()

  return (
    <motion.button
      type="button"
      onClick={toggleMute}
      className="fixed bottom-6 right-6 z-50 glass rounded-full w-12 h-12 flex items-center justify-center text-xl hover:scale-110 transition-transform"
      whileTap={{ scale: 0.9 }}
      aria-label={muted ? 'Enable sound' : 'Mute sound'}
      title={muted ? 'Enable sound' : 'Mute sound'}
    >
      {muted ? '🔇' : '🔊'}
    </motion.button>
  )
}
