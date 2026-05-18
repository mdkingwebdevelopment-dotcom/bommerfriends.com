import { useEffect } from 'react'

const KONAMI = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'KeyB', 'KeyA',
]

export function useKonami(onUnlock: () => void) {
  useEffect(() => {
    let index = 0
    const handler = (e: KeyboardEvent) => {
      if (e.code === KONAMI[index]) {
        index++
        if (index === KONAMI.length) {
          index = 0
          onUnlock()
        }
      } else {
        index = e.code === KONAMI[0] ? 1 : 0
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onUnlock])
}
