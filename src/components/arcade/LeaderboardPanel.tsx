import { SQUAD_MEMBERS } from '../../data/squad'
import { useGameStore } from '../../store/gameStore'

export function LeaderboardPanel() {
  const leaderboards = useGameStore((s) => s.leaderboards)

  return (
    <div className="glass rounded-2xl p-6 mb-10">
      <h2 className="font-display text-xl text-cyan-400 mb-4 text-center">LEADERBOARDS</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SQUAD_MEMBERS.map((m) => {
          const entries = leaderboards[m.id] ?? []
          return (
            <div key={m.id} className="rounded-xl bg-black/30 p-3 border border-white/5">
              <h3 className="text-sm font-display mb-2" style={{ color: m.theme.primary }}>
                {m.codename}
              </h3>
              {entries.length === 0 ? (
                <p className="text-xs text-gray-600">No scores yet</p>
              ) : (
                <ol className="text-xs space-y-1">
                  {entries.slice(0, 5).map((e, i) => (
                    <li key={i} className="flex justify-between text-gray-400">
                      <span>{e.name}</span>
                      <span style={{ color: m.theme.primary }}>{e.score}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
