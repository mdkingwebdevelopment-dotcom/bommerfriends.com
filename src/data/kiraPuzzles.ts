import type { KiraPuzzle } from '../types'

export const KIRA_PUZZLES: KiraPuzzle[] = [
  {
    id: 'p1',
    question: 'I have keys but no locks. I have space but no room. You can enter but cant go outside. What am I?',
    hint: 'You are using one right now.',
    answers: ['keyboard', 'a keyboard', 'the keyboard'],
  },
  {
    id: 'p2',
    question: 'The more you take, the more you leave behind. What are they?',
    hint: 'Think about walking.',
    answers: ['footsteps', 'steps', 'footstep'],
  },
  {
    id: 'p3',
    question: 'I speak without a mouth and hear without ears. I have no body, but come alive with wind. What am I?',
    hint: 'Sound travels through me.',
    answers: ['echo', 'an echo'],
  },
  {
    id: 'p4',
    question: 'What has a head, a tail, but no body?',
    hint: 'You flip me for luck.',
    answers: ['coin', 'a coin'],
  },
  {
    id: 'p5',
    question: 'In coding: what returns itself when called?',
    hint: 'Functional programming favorite.',
    answers: ['recursion', 'recursive function', 'a recursive function'],
  },
]
