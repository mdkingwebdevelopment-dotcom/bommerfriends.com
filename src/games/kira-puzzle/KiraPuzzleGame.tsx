import { motion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { KIRA_PUZZLES } from '../../data/kiraPuzzles'
import { useGameStore } from '../../store/gameStore'

export function KiraPuzzleGame() {
  const navigate = useNavigate()
  const { addGameResult, addLeaderboardEntry, markGamePlayed } = useGameStore()
  const [finalScore, setFinalScore] = useState(0)

  useEffect(() => {
    markGamePlayed('kira')
  }, [markGamePlayed])
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [timeLeft, setTimeLeft] = useState(120)
  const [score, setScore] = useState(0)
  const [glitch, setGlitch] = useState(false)
  const [done, setDone] = useState(false)

  const puzzle = KIRA_PUZZLES[index]

  useEffect(() => {
    if (done) return
    const t = setInterval(() => setTimeLeft((x) => (x <= 0 ? 0 : x - 1)), 1000)
    return () => clearInterval(t)
  }, [done])

  useEffect(() => {
    if (timeLeft === 0 && !done) finish(false, score)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, done])

  const finish = useCallback(
    (won: boolean, bonusScore: number) => {
      const final = won ? bonusScore + timeLeft * 5 : bonusScore
      setFinalScore(final)
      setDone(true)
      addGameResult({ gameId: 'kira', score: final })
      addLeaderboardEntry('kira', { name: 'You', score: final, date: new Date().toLocaleDateString() })
    },
    [timeLeft, addGameResult, addLeaderboardEntry]
  )

  const submit = () => {
    const normalized = answer.trim().toLowerCase()
    if (puzzle.answers.some((a) => a.toLowerCase() === normalized)) {
      const nextScore = score + 200
      setScore(nextScore)
      if (index >= KIRA_PUZZLES.length - 1) {
        finish(true, nextScore)
      } else {
        setIndex((i) => i + 1)
        setAnswer('')
      }
    } else {
      setGlitch(true)
      setTimeout(() => setGlitch(false), 400)
      setTimeLeft((t) => Math.max(0, t - 10))
    }
  }

  if (done) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center px-4">
        <div className="glass rounded-2xl p-8 text-center max-w-md border border-red-900">
          <h2 className="font-display text-2xl text-red-500 mb-4">CASE CLOSED</h2>
          <p className="text-4xl font-display text-white mb-6">{finalScore}</p>
          <button type="button" onClick={() => navigate('/arcade')} className="text-cyan-400">
            ← Arcade
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen pt-24 px-4 ${glitch ? 'glitch-active' : ''}`}>
      <div className="max-w-lg mx-auto">
        <button type="button" onClick={() => navigate('/arcade')} className="text-cyan-400 text-sm mb-4">
          ← Arcade
        </button>
        <h1 className="font-display text-2xl text-red-600 mb-2">DEATH NOTE PUZZLE</h1>
        <div className="flex justify-between text-sm text-gray-500 mb-6">
          <span>Puzzle {index + 1}/{KIRA_PUZZLES.length}</span>
          <span className="text-red-400">{timeLeft}s</span>
          <span>Score: {score}</span>
        </div>
        <div className="glass rounded-xl p-6 border border-red-900/50">
          <p className="text-gray-200 mb-4 leading-relaxed">{puzzle.question}</p>
          <p className="text-xs text-red-400/70 mb-4">Hint: {puzzle.hint}</p>
          <input
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            className="w-full bg-black/50 border border-red-800 rounded-lg px-4 py-3 text-white mb-4 focus:outline-none focus:border-red-500"
            placeholder="Enter answer..."
          />
          <motion.button
            type="button"
            onClick={submit}
            className="w-full py-3 rounded-lg bg-red-900 text-white font-display tracking-wider"
            whileTap={{ scale: 0.98 }}
          >
            SUBMIT
          </motion.button>
        </div>
      </div>
    </div>
  )
}
