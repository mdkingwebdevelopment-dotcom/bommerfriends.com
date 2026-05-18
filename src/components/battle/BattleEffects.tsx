import { motion } from 'framer-motion'
import type { BattleEffect } from '../../types'

interface Props {
  effect: BattleEffect | null
  color: string
}

export function BattleEffects({ effect, color }: Props) {
  if (!effect) return null

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-[100] flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {effect === 'shadowClone' && (
        <>
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-16 h-16 rounded-full border-2 border-orange-500 opacity-60"
              initial={{ scale: 0, x: 0, y: 0 }}
              animate={{
                scale: [0, 1.2, 0.8],
                x: Math.cos((i / 8) * Math.PI * 2) * 150,
                y: Math.sin((i / 8) * Math.PI * 2) * 150,
                opacity: [0.8, 0.4, 0],
              }}
              transition={{ duration: 0.8 }}
            />
          ))}
        </>
      )}

      {effect === 'lightningSlash' && (
        <motion.svg
          width="100%"
          height="100%"
          viewBox="0 0 400 400"
          className="absolute"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.5 }}
        >
          <motion.path
            d="M50,200 L150,80 L120,200 L250,50 L200,200 L350,150"
            fill="none"
            stroke={color}
            strokeWidth="4"
            filter="drop-shadow(0 0 10px #7B2FFF)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.3 }}
          />
        </motion.svg>
      )}

      {effect === 'infinity' && (
        <motion.div
          className="w-64 h-64 rounded-full border-4"
          style={{ borderColor: color, boxShadow: `0 0 60px ${color}` }}
          animate={{ scale: [0.5, 1.5, 1], rotate: 360, opacity: [1, 0.5, 0] }}
          transition={{ duration: 1 }}
        />
      )}

      {effect === 'darkPulse' && (
        <motion.div
          className="absolute inset-0"
          style={{ background: `radial-gradient(circle, ${color}40 0%, transparent 70%)` }}
          animate={{ scale: [0, 2], opacity: [0.8, 0] }}
          transition={{ duration: 0.6 }}
        />
      )}

      {effect === 'stretchPunch' && (
        <motion.div
          className="h-8 rounded-full origin-left"
          style={{ width: 300, background: color, boxShadow: `0 0 20px ${color}` }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: [0, 1.2, 0] }}
          transition={{ duration: 0.4 }}
        />
      )}
    </motion.div>
  )
}
