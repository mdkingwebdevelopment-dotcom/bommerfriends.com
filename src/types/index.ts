export type BattleEffect =
  | 'shadowClone'
  | 'lightningSlash'
  | 'infinity'
  | 'darkPulse'
  | 'stretchPunch'

export type SquadId = 'naruto' | 'sasuke' | 'gojo' | 'kira' | 'luffy'

export interface MemberStats {
  coding: number
  creativity: number
  leadership: number
  gaming: number
  editing: number
  communication: number
  meme: number
}

export interface MemberTheme {
  primary: string
  secondary: string
  glow: string
  gradient: string
}

export interface SquadMember {
  id: SquadId
  name: string
  codename: string
  archetype: string
  inspiration: string
  theme: MemberTheme
  avatar: string
  skills: string[]
  personality: string
  powerLevel: number
  stats: MemberStats
  social: {
    github?: string
    instagram?: string
    twitter?: string
    linkedin?: string
  }
  battle: {
    quote: string
    quoteTa?: string
    effect: BattleEffect
    shakeIntensity: number
  }
  gameRoute: string
  voiceLine: string
  tamilDialogue: string
}

export interface TimelineEntry {
  id: string
  year: string
  title: string
  description: string
  icon: string
  chapter: 'school' | 'gaming' | 'memes' | 'projects' | 'future'
}

export interface KiraPuzzle {
  id: string
  question: string
  hint: string
  answers: string[]
}

export interface LeaderboardEntry {
  name: string
  score: number
  date: string
}

export type GameId = SquadId | 'boss'

export interface GameResult {
  gameId: GameId
  score: number
  combo?: number
}
