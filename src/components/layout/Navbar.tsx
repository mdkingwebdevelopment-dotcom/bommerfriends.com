import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'

const LINKS = [
  { href: '/#hero', label: 'Home' },
  { href: '/#squad', label: 'Squad' },
  { href: '/#stats', label: 'Stats' },
  { href: '/#battle', label: 'Battle' },
  { href: '/#timeline', label: 'Timeline' },
  { href: '/arcade', label: 'Arcade' },
]

export function Navbar() {
  const location = useLocation()
  const isArcade = location.pathname.startsWith('/arcade')

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 glass mx-4 mt-4 rounded-2xl px-4 py-3 max-w-6xl md:mx-auto"
    >
      <div className="flex items-center justify-between gap-4">
        <Link to="/" className="font-display text-sm md:text-base text-cyan-400 neon-text shrink-0">
          நாங்க 5 பேரு
        </Link>
        <div className="flex flex-wrap gap-1 md:gap-3 justify-end">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-xs md:text-sm px-2 py-1 rounded-lg transition-colors ${
                (link.href === '/arcade' && isArcade) || (!isArcade && link.href.startsWith('/#'))
                  ? 'text-cyan-400 bg-white/5'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  )
}
