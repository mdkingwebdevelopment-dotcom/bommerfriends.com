import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SQUAD_MEMBERS } from '../../data/squad'
import { ACHIEVEMENT_LABELS, useGameStore } from '../../store/gameStore'
import { LeaderboardPanel } from './LeaderboardPanel'

export function ArcadeHub() {
  const { totalXp, level, achievements, bossUnlocked, bossDefeated, highScores, checkBossUnlock } =
    useGameStore()

  useEffect(() => {
    checkBossUnlock()
  }, [checkBossUnlock])

  return (
    <div className="min-h-screen pt-28 pb-16 px-4 max-w-6xl mx-auto">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-4xl md:text-6xl text-center neon-text text-pink-400 mb-2"
      >
        NEON ARCADE
      </motion.h1>
      <p className="text-center text-gray-400 mb-8">Choose your fighter. Earn XP. Become legend.</p>

      <motion.div
        className="glass rounded-2xl p-6 mb-10 max-w-lg mx-auto"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <div className="flex justify-between text-sm mb-2">
          <span>Squad Level {level}</span>
          <span>{totalXp} XP</span>
        </div>
        <div className="h-3 rounded-full bg-black/40 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-400"
            animate={{ width: `${(totalXp % 500) / 5}%` }}
          />
        </div>
        {achievements.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {achievements.map((id) => (
              <span key={id} className="text-xs px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-400">
                🏆 {ACHIEVEMENT_LABELS[id] ?? id}
              </span>
            ))}
          </div>
        )}
      </motion.div>

      <LeaderboardPanel />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {SQUAD_MEMBERS.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.03 }}
            className="glass rounded-2xl p-6 relative overflow-hidden group"
            style={{ boxShadow: `0 0 25px ${m.theme.glow}` }}
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity"
              style={{ background: m.theme.gradient }}
            />
            <img src={m.avatar} alt="" className="w-16 h-16 rounded-full mx-auto mb-3 border-2" style={{ borderColor: m.theme.primary }} />
            <h3 className="font-display text-center text-lg" style={{ color: m.theme.primary }}>
              {m.codename}
            </h3>
            <p className="text-center text-xs text-gray-500 mb-2">
              High Score: {highScores[m.id] ?? 0}
            </p>
            <Link
              to={m.gameRoute}
              className="block text-center py-2 rounded-lg font-display text-sm tracking-wider mt-4 transition-transform hover:scale-105"
              style={{ background: m.theme.gradient, color: '#fff' }}
            >
              ▶ PLAY NOW
            </Link>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`glass rounded-2xl p-6 flex flex-col items-center justify-center ${
            !bossUnlocked ? 'opacity-50' : ''
          }`}
        >
          <span className="text-4xl mb-2">👹</span>
          <h3 className="font-display text-lg text-red-500">FINAL BATTLE</h3>
          <p className="text-xs text-gray-500 text-center mt-2 mb-4">
            {bossUnlocked
              ? 'All games cleared. Face the glitch monster!'
              : 'Play all 5 games to unlock'}
          </p>
          {bossUnlocked ? (
            <Link
              to="/arcade/boss"
              className="px-6 py-2 rounded-lg bg-red-600 text-white font-display text-sm hover:bg-red-500"
            >
              {bossDefeated ? 'PLAY AGAIN' : 'UNLOCK BOSS'}
            </Link>
          ) : (
            <span className="text-2xl">🔒</span>
          )}
        </motion.div>
      </div>

      <Link to="/" className="block text-center text-cyan-400 hover:underline">
        ← Back to Squad Home
      </Link>
    </div>
  )
}
