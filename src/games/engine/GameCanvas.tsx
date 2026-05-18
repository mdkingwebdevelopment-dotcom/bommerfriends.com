import { useEffect, useRef, useState } from 'react'
import Phaser from 'phaser'
import { useNavigate } from 'react-router-dom'
import type { GameId, GameResult } from '../../types'
import { useGameStore } from '../../store/gameStore'

interface Props {
  createConfig: (
    parent: HTMLElement,
    onEnd: (result: GameResult) => void
  ) => Phaser.Types.Core.GameConfig
  gameId: GameId
  title: string
  color: string
}

export function GameCanvas({ createConfig, gameId, title, color }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const gameRef = useRef<Phaser.Game | null>(null)
  const navigate = useNavigate()
  const { addGameResult, addLeaderboardEntry, markGamePlayed } = useGameStore()
  const [gameOver, setGameOver] = useState<{ score: number; combo?: number } | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const onEnd = (result: GameResult) => {
      addGameResult(result)
      addLeaderboardEntry(gameId, {
        name: 'You',
        score: result.score,
        date: new Date().toLocaleDateString(),
      })
      setGameOver({ score: result.score, combo: result.combo })
    }

    if (gameId !== 'boss') markGamePlayed(gameId)

    const config = createConfig(containerRef.current, onEnd)
    gameRef.current = new Phaser.Game(config)

    return () => {
      gameRef.current?.destroy(true)
      gameRef.current = null
    }
  }, [createConfig, gameId, addGameResult, addLeaderboardEntry, markGamePlayed])

  return (
    <div className="min-h-screen pt-20 pb-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <button
            type="button"
            onClick={() => navigate('/arcade')}
            className="text-cyan-400 hover:underline text-sm"
          >
            ← Arcade
          </button>
          <h1 className="font-display text-xl" style={{ color }}>
            {title}
          </h1>
        </div>
        <div
          ref={containerRef}
          className="rounded-xl overflow-hidden border border-white/10 mx-auto bg-black"
        />
        <p className="text-center text-xs text-gray-500 mt-4">
          Desktop: Keys shown in-game · Mobile: Touch controls
        </p>
      </div>

      {gameOver && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
          <div className="glass rounded-2xl p-8 text-center max-w-sm">
            <h2 className="font-display text-2xl text-cyan-400 mb-2">GAME OVER</h2>
            <p className="text-4xl font-display mb-2">{gameOver.score}</p>
            {gameOver.combo !== undefined && (
              <p className="text-gray-400 text-sm">Max Combo: {gameOver.combo}</p>
            )}
            <div className="flex gap-4 mt-6 justify-center">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2 rounded-lg bg-cyan-600 text-white text-sm"
              >
                Retry
              </button>
              <button
                type="button"
                onClick={() => navigate('/arcade')}
                className="px-4 py-2 rounded-lg border border-gray-600 text-sm"
              >
                Arcade
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
