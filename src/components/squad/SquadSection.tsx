import { SQUAD_MEMBERS } from '../../data/squad'
import { SquadCard } from './SquadCard'

export function SquadSection() {
  return (
    <section id="squad" className="section-padding">
      <h2 className="font-display text-3xl md:text-5xl text-center mb-4 neon-text text-cyan-400">
        SQUAD ROSTER
      </h2>
      <p className="text-center text-gray-400 mb-12 max-w-xl mx-auto">
        Five heroes. Five powers. One unstoppable friendship.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {SQUAD_MEMBERS.map((m, i) => (
          <SquadCard key={m.id} member={m} index={i} />
        ))}
      </div>
    </section>
  )
}
