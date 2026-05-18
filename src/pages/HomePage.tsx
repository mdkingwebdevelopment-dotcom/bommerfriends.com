import { BattleMode } from '../components/battle/BattleMode'
import { HeroSection } from '../components/hero/HeroSection'
import { SquadSection } from '../components/squad/SquadSection'
import { StatsDashboard } from '../components/stats/StatsDashboard'
import { TimelineSection } from '../components/timeline/TimelineSection'
import { useGameStore } from '../store/gameStore'

export function HomePage() {
  const bossDefeated = useGameStore((s) => s.bossDefeated)

  return (
    <>
      <HeroSection />
      <SquadSection />
      <StatsDashboard />
      <BattleMode />
      <TimelineSection />
      <footer className="text-center py-12 text-gray-600 text-sm">
        <p>நாங்க 5 பேரு — Built with legendary friendship</p>
        <p className="mt-2 text-xs opacity-50">↑↑↓↓←→←→BA — Konami code awaits</p>
        {bossDefeated && (
          <p className="mt-2 text-xs text-cyan-500/40 tracking-[0.3em]">◈ LEGEND STATUS ACHIEVED ◈</p>
        )}
      </footer>
    </>
  )
}
