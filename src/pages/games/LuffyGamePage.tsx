import { useMemo } from 'react'
import { GameCanvas } from '../../games/engine/GameCanvas'
import { createLuffyConfig } from '../../games/luffy-stretch/luffyGame'

export function LuffyGamePage() {
  const createConfig = useMemo(
    () => (parent: HTMLElement, onEnd: Parameters<typeof createLuffyConfig>[1]) =>
      createLuffyConfig(parent, onEnd),
    []
  )
  return (
    <GameCanvas
      createConfig={createConfig}
      gameId="luffy"
      title="Stretch Battle"
      color="#FF1744"
    />
  )
}
