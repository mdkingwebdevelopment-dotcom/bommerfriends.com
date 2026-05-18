import { lazy } from 'react'

export const NarutoGamePage = lazy(() =>
  import('./NarutoGamePage').then((m) => ({ default: m.NarutoGamePage }))
)

export const SasukeGamePage = lazy(() =>
  import('./SasukeGamePage').then((m) => ({ default: m.SasukeGamePage }))
)

export const GojoGamePage = lazy(() =>
  import('./GojoGamePage').then((m) => ({ default: m.GojoGamePage }))
)

export const LuffyGamePage = lazy(() =>
  import('./LuffyGamePage').then((m) => ({ default: m.LuffyGamePage }))
)

export const BossGamePage = lazy(() =>
  import('./BossGamePage').then((m) => ({ default: m.BossGamePage }))
)

export const KiraPuzzleGame = lazy(() =>
  import('../../games/kira-puzzle/KiraPuzzleGame').then((m) => ({ default: m.KiraPuzzleGame }))
)
