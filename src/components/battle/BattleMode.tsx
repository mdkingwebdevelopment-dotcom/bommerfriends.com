import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { SQUAD_MEMBERS } from '../../data/squad'
import type { BattleEffect, SquadMember } from '../../types'
import { screenShake } from '../../utils/shake'
import { BattleEffects } from './BattleEffects'

export function BattleMode() {
  const [activeEffect, setActiveEffect] = useState<BattleEffect | null>(null)
  const [quote, setQuote] = useState<SquadMember | null>(null)

  const trigger = (member: SquadMember) => {
    setActiveEffect(member.battle.effect)
    setQuote(member)
    screenShake(member.battle.shakeIntensity)
    setTimeout(() => setActiveEffect(null), 1000)
    setTimeout(() => setQuote(null), 3000)
  }

  return (
    <section id="battle" className="section-padding relative overflow-hidden">
      <h2 className="font-display text-3xl md:text-5xl text-center mb-4 neon-text text-red-400">
        ANIME BATTLE MODE
      </h2>
      <p className="text-center text-gray-400 mb-12">Click a hero to unleash their power</p>

      <div className="flex flex-wrap justify-center gap-6 md:gap-10">
        {SQUAD_MEMBERS.map((m) => (
          <motion.button
            key={m.id}
            type="button"
            onClick={() => trigger(m)}
            className="glass rounded-2xl p-4 w-28 md:w-36 flex flex-col items-center gap-2 cursor-pointer"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            style={{ boxShadow: `0 0 20px ${m.theme.glow}` }}
          >
            <img
              src={m.avatar}
              alt={m.codename}
              className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-2"
              style={{ borderColor: m.theme.primary }}
            />
            <span className="text-xs font-display" style={{ color: m.theme.primary }}>
              {m.codename}
            </span>
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence>
        {activeEffect && quote && (
          <BattleEffects effect={activeEffect} color={quote.theme.primary} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {quote && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed bottom-32 left-1/2 -translate-x-1/2 z-[200] glass px-8 py-4 rounded-2xl max-w-md text-center"
            style={{ borderColor: quote.theme.primary, boxShadow: `0 0 30px ${quote.theme.glow}` }}
          >
            <p className="font-display text-lg" style={{ color: quote.theme.primary }}>
              "{quote.battle.quote}"
            </p>
            {quote.battle.quoteTa && (
              <p className="text-sm text-gray-400 mt-1 font-tamil">{quote.battle.quoteTa}</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
