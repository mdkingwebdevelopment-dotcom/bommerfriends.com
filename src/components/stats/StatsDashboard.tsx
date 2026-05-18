import { motion } from 'framer-motion'
import { useState } from 'react'
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts'
import { SQUAD_MEMBERS, STAT_LABELS } from '../../data/squad'
import type { SquadId } from '../../types'

export function StatsDashboard() {
  const [selected, setSelected] = useState<SquadId | 'all'>('all')

  const radarData = STAT_LABELS.map(({ key, label }) => {
    const point: Record<string, string | number> = { stat: label }
    if (selected === 'all') {
      SQUAD_MEMBERS.forEach((m) => {
        point[m.codename] = m.stats[key]
      })
    } else {
      const m = SQUAD_MEMBERS.find((x) => x.id === selected)!
      point[m.codename] = m.stats[key]
    }
    return point
  })

  return (
    <section id="stats" className="section-padding">
      <h2 className="font-display text-3xl md:text-5xl text-center mb-4 neon-text text-purple-400">
        POWER COMPARISON
      </h2>
      <p className="text-center text-gray-400 mb-8">Interactive stats dashboard</p>

      <div className="flex flex-wrap gap-2 justify-center mb-8">
        <button
          type="button"
          onClick={() => setSelected('all')}
          className={`px-4 py-1 rounded-full text-sm border ${
            selected === 'all' ? 'border-cyan-400 text-cyan-400' : 'border-gray-600 text-gray-400'
          }`}
        >
          All Squad
        </button>
        {SQUAD_MEMBERS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelected(m.id)}
            className="px-4 py-1 rounded-full text-sm border transition-colors"
            style={{
              borderColor: selected === m.id ? m.theme.primary : '#444',
              color: selected === m.id ? m.theme.primary : '#888',
            }}
          >
            {m.codename}
          </button>
        ))}
      </div>

      <div className="glass rounded-2xl p-4 md:p-8 h-80 md:h-96 mb-12">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData}>
            <PolarGrid stroke="#333" />
            <PolarAngleAxis dataKey="stat" tick={{ fill: '#8892b0', fontSize: 11 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#555' }} />
            {(selected === 'all' ? SQUAD_MEMBERS : SQUAD_MEMBERS.filter((m) => m.id === selected)).map(
              (m) => (
                <Radar
                  key={m.id}
                  name={m.codename}
                  dataKey={m.codename}
                  stroke={m.theme.primary}
                  fill={m.theme.primary}
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              )
            )}
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SQUAD_MEMBERS.map((m) => (
          <div key={m.id} className="glass rounded-xl p-4">
            <h4 className="font-display text-sm mb-3" style={{ color: m.theme.primary }}>
              {m.codename}
            </h4>
            {STAT_LABELS.map(({ key, label }) => (
              <div key={key} className="mb-2">
                <div className="flex justify-between text-xs text-gray-400 mb-0.5">
                  <span>{label}</span>
                  <span>{m.stats[key]}</span>
                </div>
                <div className="h-1.5 rounded-full bg-black/40 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full energy-bar"
                    style={{ background: m.theme.gradient }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${m.stats[key]}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
