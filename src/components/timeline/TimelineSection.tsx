import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import { TIMELINE } from '../../data/timeline'

gsap.registerPlugin(ScrollTrigger)

export function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.timeline-item').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -60 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="timeline" className="section-padding" ref={containerRef}>
      <h2 className="font-display text-3xl md:text-5xl text-center mb-4 neon-text text-yellow-400">
        TEAM TIMELINE
      </h2>
      <p className="text-center text-gray-400 mb-16">Our legend, chapter by chapter</p>

      <motion.div className="relative max-w-2xl mx-auto">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-cyan-500 to-orange-500 md:-translate-x-1/2" />

        {TIMELINE.map((entry, i) => (
          <div
            key={entry.id}
            className={`timeline-item relative flex gap-6 mb-12 ${
              i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            } pl-12 md:pl-0 md:w-1/2 ${i % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'}`}
          >
            <div
              className="absolute left-2 md:left-auto md:right-0 md:translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center text-lg glass z-10"
              style={{ ...(i % 2 !== 0 && { md: { right: 'auto', left: 0, transform: 'translateX(-50%)' } }) }}
            >
              {entry.icon}
            </div>
            <div className="glass rounded-2xl p-6 flex-1">
              <span className="text-xs text-cyan-400 tracking-widest">{entry.year}</span>
              <h3 className="font-display text-xl mt-1 mb-2">{entry.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{entry.description}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  )
}
