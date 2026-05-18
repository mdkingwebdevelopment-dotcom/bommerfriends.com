import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { GameResult, LeaderboardEntry, SquadId } from '../types'

const XP_PER_SCORE = 0.1
const LEVEL_XP = 500

interface GameState {
  totalXp: number
  level: number
  gamesPlayed: Record<string, boolean>
  highScores: Record<string, number>
  leaderboards: Record<string, LeaderboardEntry[]>
  achievements: string[]
  konamiUnlocked: boolean
  darkAnimeMode: boolean
  bossUnlocked: boolean
  bossDefeated: boolean

  addGameResult: (result: GameResult) => void
  addLeaderboardEntry: (gameId: string, entry: LeaderboardEntry) => void
  unlockAchievement: (id: string) => void
  setKonamiUnlocked: (v: boolean) => void
  toggleDarkAnimeMode: () => void
  checkBossUnlock: () => boolean
  markGamePlayed: (gameId: string) => void
}

function calcLevel(xp: number) {
  return Math.floor(xp / LEVEL_XP) + 1
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      totalXp: 0,
      level: 1,
      gamesPlayed: {},
      highScores: {},
      leaderboards: {},
      achievements: [],
      konamiUnlocked: false,
      darkAnimeMode: false,
      bossUnlocked: false,
      bossDefeated: false,

      addGameResult: (result) => {
        const { gameId, score, combo } = result
        const xpGain = Math.floor(score * XP_PER_SCORE + (combo ?? 0) * 2)
        const prev = get().highScores[gameId] ?? 0
        const newHigh = Math.max(prev, score)

        set((s) => {
          const gamesPlayed = { ...s.gamesPlayed, [gameId]: true }
          const totalXp = s.totalXp + xpGain
          const level = calcLevel(totalXp)
          const bossUnlocked =
            ['naruto', 'sasuke', 'gojo', 'kira', 'luffy'].every((id) => gamesPlayed[id]) ||
            s.bossUnlocked

          return {
            gamesPlayed,
            highScores: { ...s.highScores, [gameId]: newHigh },
            totalXp,
            level,
            bossUnlocked,
          }
        })

        if (score > 0 && !get().achievements.includes(`first_${gameId}`)) {
          get().unlockAchievement(`first_${gameId}`)
        }
        if ((combo ?? 0) >= 10 && !get().achievements.includes('combo_10')) {
          get().unlockAchievement('combo_10')
        }
        if (score >= 1000 && !get().achievements.includes('high_scorer')) {
          get().unlockAchievement('high_scorer')
        }
        if (gameId === 'boss' && score > 0) {
          set({ bossDefeated: true })
        }
      },

      addLeaderboardEntry: (gameId, entry) => {
        set((s) => {
          const list = [...(s.leaderboards[gameId] ?? []), entry]
            .sort((a, b) => b.score - a.score)
            .slice(0, 10)
          return { leaderboards: { ...s.leaderboards, [gameId]: list } }
        })
      },

      unlockAchievement: (id) => {
        set((s) =>
          s.achievements.includes(id)
            ? s
            : { achievements: [...s.achievements, id] }
        )
      },

      setKonamiUnlocked: (v) => set({ konamiUnlocked: v }),
      toggleDarkAnimeMode: () => set((s) => ({ darkAnimeMode: !s.darkAnimeMode })),

      checkBossUnlock: () => {
        const { gamesPlayed, bossUnlocked } = get()
        const allPlayed = (['naruto', 'sasuke', 'gojo', 'kira', 'luffy'] as SquadId[]).every(
          (id) => gamesPlayed[id]
        )
        if (allPlayed && !bossUnlocked) set({ bossUnlocked: true })
        return get().bossUnlocked || allPlayed
      },

      markGamePlayed: (gameId) => {
        set((s) => ({ gamesPlayed: { ...s.gamesPlayed, [gameId]: true } }))
        get().checkBossUnlock()
      },
    }),
    { name: 'anime-squad-save' }
  )
)

export const ACHIEVEMENT_LABELS: Record<string, string> = {
  first_naruto: 'Clone Master',
  first_sasuke: 'Lightning Initiate',
  first_gojo: 'Infinity Awakened',
  first_kira: 'Justice Served',
  first_luffy: 'Pirate Rookie',
  combo_10: 'Combo King',
  high_scorer: 'High Scorer',
  boss_clear: 'Legendary Squad',
}
