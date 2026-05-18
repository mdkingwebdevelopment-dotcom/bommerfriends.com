import { motion } from 'framer-motion'
import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import { SQUAD_MEMBERS } from '../../data/squad'
import { ParticleField } from './ParticleField'
import { WallpaperRotator } from './WallpaperRotator'
import { WeatherOverlay } from './WeatherOverlay'

const TITLE = 'நாங்க 5 பேரு'

export function HeroSection() {
  const avatarsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!avatarsRef.current) return
    const els = avatarsRef.current.children
    gsap.fromTo(
      els,
      { scale: 0, opacity: 0, y: 80 },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'back.out(1.7)',
        delay: 1.2,
      }
    )
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24">
      <WallpaperRotator />
      <WeatherOverlay />
      <ParticleField />

      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: [
            'radial-gradient(ellipse at 50% 0%, rgba(255,107,0,0.15) 0%, transparent 60%)',
            'radial-gradient(ellipse at 50% 0%, rgba(0,245,255,0.15) 0%, transparent 60%)',
            'radial-gradient(ellipse at 50% 0%, rgba(123,47,255,0.15) 0%, transparent 60%)',
          ],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="relative z-10 text-center px-4">
        <motion.h1
          lang="ta"
          className="font-tamil text-4xl sm:text-6xl md:text-8xl font-black mb-4"
          style={{
            fontFamily: 'var(--font-tamil)',
            background: 'linear-gradient(90deg, #FF6B00, #00F5FF, #7B2FFF, #FFD600)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 0 30px rgba(0,245,255,0.5))',
          }}
        >
          {TITLE.split('').map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.08, duration: 0.5 }}
              className="inline-block"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          className="font-display text-lg md:text-2xl text-gray-300 tracking-widest mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Different powers. One legendary squad.
        </motion.p>

        <div ref={avatarsRef} className="flex flex-wrap justify-center gap-4 md:gap-8">
          {SQUAD_MEMBERS.map((m) => (
            <motion.a
              key={m.id}
              href={`#squad-${m.id}`}
              className="group relative"
              whileHover={{ scale: 1.1 }}
            >
              <div
                className="w-16 h-16 md:w-24 md:h-24 rounded-full overflow-hidden border-2 transition-shadow"
                style={{
                  borderColor: m.theme.primary,
                  boxShadow: `0 0 20px ${m.theme.glow}`,
                }}
              >
                <img src={m.avatar} alt={m.codename} className="w-full h-full object-cover" />
              </div>
              <span
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                style={{ color: m.theme.primary }}
              >
                {m.codename}
              </span>
            </motion.a>
          ))}
        </div>

        <motion.a
          href="#squad"
          className="inline-block mt-20 px-8 py-3 rounded-full font-display text-sm tracking-widest border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ delay: 2, y: { repeat: Infinity, duration: 2 } }}
        >
          ENTER SQUAD ↓
        </motion.a>
      </div>
    </section>
  )
}
