import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import { lazy, Suspense, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { UltimateCinematic } from './components/battle/UltimateCinematic'
import { BgmToggle } from './components/layout/BgmToggle'
import { CustomCursor } from './components/layout/CustomCursor'
import { EasterEggs } from './components/layout/EasterEggs'
import { LoadingScreen } from './components/layout/LoadingScreen'
import { Navbar } from './components/layout/Navbar'
import { useReducedMotion } from './hooks/useReducedMotion'
import { ArcadePage } from './pages/ArcadePage'
import { HomePage } from './pages/HomePage'
import {
  BossGamePage,
  GojoGamePage,
  KiraPuzzleGame,
  LuffyGamePage,
  NarutoGamePage,
  SasukeGamePage,
} from './pages/games/GamePages'

function GameLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="font-display text-cyan-400"
      >
        Loading game...
      </motion.p>
    </div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const reduced = useReducedMotion()
  const location = useLocation()

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ duration: 1.2 })
    const raf = (time: number) => {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [reduced])

  return (
  <>
    <AnimatePresence>{loading && <LoadingScreen onComplete={() => setLoading(false)} />}</AnimatePresence>

    {!loading && (
      <div id="app-root">
        <Navbar />
        <CustomCursor />
        <BgmToggle />
        <EasterEggs />
        <UltimateCinematic />

        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            className={location.pathname.startsWith('/arcade') ? 'route-glitch' : ''}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/arcade" element={<ArcadePage />} />
              <Route
                path="/arcade/naruto"
                element={
                  <Suspense fallback={<GameLoader />}>
                    <NarutoGamePage />
                  </Suspense>
                }
              />
              <Route
                path="/arcade/sasuke"
                element={
                  <Suspense fallback={<GameLoader />}>
                    <SasukeGamePage />
                  </Suspense>
                }
              />
              <Route
                path="/arcade/gojo"
                element={
                  <Suspense fallback={<GameLoader />}>
                    <GojoGamePage />
                  </Suspense>
                }
              />
              <Route
                path="/arcade/kira"
                element={
                  <Suspense fallback={<GameLoader />}>
                    <KiraPuzzleGame />
                  </Suspense>
                }
              />
              <Route
                path="/arcade/luffy"
                element={
                  <Suspense fallback={<GameLoader />}>
                    <LuffyGamePage />
                  </Suspense>
                }
              />
              <Route
                path="/arcade/boss"
                element={
                  <Suspense fallback={<GameLoader />}>
                    <BossGamePage />
                  </Suspense>
                }
              />
            </Routes>
          </motion.main>
        </AnimatePresence>
      </div>
    )}
  </>
  )
}
