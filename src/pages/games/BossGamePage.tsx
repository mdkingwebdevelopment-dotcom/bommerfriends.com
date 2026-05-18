import { useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { GameCanvas } from '../../games/engine/GameCanvas'
import { createBossConfig } from '../../games/secret-boss/bossGame'
import { useGameStore } from '../../store/gameStore'

export function BossGamePage() {
  const navigate = useNavigate()
  const { bossUnlocked, checkBossUnlock, unlockAchievement } = useGameStore()

  useEffect(() => {
    checkBossUnlock()
    if (!bossUnlocked && !checkBossUnlock()) {
      navigate('/arcade')
    }
  }, [bossUnlocked, checkBossUnlock, navigate])

  const createConfig = useMemo(
    () => (parent: HTMLElement, onEnd: Parameters<typeof createBossConfig>[1]) =>
      createBossConfig(parent, (r) => {
        onEnd(r)
        if (r.score > 0) unlockAchievement('boss_clear')
      }),
    [unlockAchievement]
  )

  if (!bossUnlocked) return null

  return (
    <GameCanvas
      createConfig={createConfig}
      gameId="boss"
      title="Final Battle"
      color="#FF0044"
    />
  )
}
