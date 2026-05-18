import { motion } from 'framer-motion'
import Tilt from 'react-parallax-tilt'
import { Link } from 'react-router-dom'
import type { SquadMember } from '../../types'

interface Props {
  member: SquadMember
  index: number
}

export function SquadCard({ member, index }: Props) {
  const m = member

  return (
    <motion.div
      id={`squad-${m.id}`}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.1 }}
    >
      <Tilt
        tiltMaxAngleX={12}
        tiltMaxAngleY={12}
        glareEnable
        glareMaxOpacity={0.25}
        glareColor={m.theme.primary}
        className="h-full"
      >
        <div
          className="holographic-border glass rounded-2xl p-6 h-full flex flex-col transition-shadow duration-300"
          style={{
            boxShadow: `0 0 30px ${m.theme.glow}`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = `0 0 50px ${m.theme.glow}, 0 0 80px ${m.theme.glow}`
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = `0 0 30px ${m.theme.glow}`
          }}
        >
          <motion.div
            className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 border-2"
            style={{ borderColor: m.theme.primary }}
            whileHover={{ scale: 1.05 }}
          >
            <img src={m.avatar} alt={m.codename} className="w-full h-full object-cover" />
          </motion.div>

          <h3 className="font-display text-xl text-center" style={{ color: m.theme.primary }}>
            {m.codename}
          </h3>
          <p className="text-center text-sm text-gray-400">{m.name} · {m.archetype}</p>
          <p className="text-center text-xs text-gray-500 mt-1 italic">{m.personality}</p>

          <motion.div className="mt-4">
            <motion.div className="flex justify-between text-xs mb-1">
              <span>Power Level</span>
              <span style={{ color: m.theme.primary }}>{m.powerLevel}%</span>
            </motion.div>
            <div className="h-2 rounded-full bg-black/40 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: m.theme.gradient }}
                initial={{ width: 0 }}
                whileInView={{ width: `${m.powerLevel}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </div>
          </motion.div>

          <div className="flex flex-wrap gap-2 mt-4 justify-center">
            {m.skills.map((s) => (
              <span
                key={s}
                className="text-xs px-2 py-0.5 rounded-full border"
                style={{ borderColor: m.theme.primary, color: m.theme.primary }}
              >
                {s}
              </span>
            ))}
          </div>

          <div className="flex gap-3 mt-4 justify-center">
            {Object.entries(m.social).map(([key, url]) =>
              url ? (
                <a
                  key={key}
                  href={url}
                  aria-label={key}
                  className="text-gray-400 hover:text-white text-sm capitalize"
                >
                  {key[0].toUpperCase()}
                </a>
              ) : null
            )}
          </div>

          <Link
            to={m.gameRoute}
            className="mt-auto pt-4 text-center text-sm font-display tracking-wider py-2 rounded-lg border transition-colors"
            style={{
              borderColor: m.theme.primary,
              color: m.theme.primary,
            }}
          >
            PLAY MINI-GAME →
          </Link>
        </div>
      </Tilt>
    </motion.div>
  )
}
