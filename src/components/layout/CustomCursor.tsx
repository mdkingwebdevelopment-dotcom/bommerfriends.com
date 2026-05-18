import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function CustomCursor() {
  const reduced = useReducedMotion()
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (reduced || 'ontouchstart' in window) return

    document.body.classList.add('custom-cursor')
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
      setVisible(true)
    }
    const leave = () => setVisible(false)

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseleave', leave)
    return () => {
      document.body.classList.remove('custom-cursor')
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', leave)
    }
  }, [reduced])

  if (reduced || !visible) return null

  return (
    <>
      <motion.div
        className="fixed pointer-events-none z-[9999] w-3 h-3 rounded-full mix-blend-difference"
        style={{
          left: pos.x - 6,
          top: pos.y - 6,
          background: 'var(--neon-cyan)',
          boxShadow: '0 0 12px var(--neon-cyan), 0 0 24px var(--neon-cyan)',
        }}
      />
      <motion.div
        className="fixed pointer-events-none z-[9998] w-8 h-8 rounded-full border border-cyan-400/40"
        style={{
          left: pos.x - 16,
          top: pos.y - 16,
          transition: 'left 0.12s ease-out, top 0.12s ease-out',
        }}
      />
    </>
  )
}
