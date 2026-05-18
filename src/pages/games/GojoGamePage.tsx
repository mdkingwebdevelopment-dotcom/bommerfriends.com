import { useMemo } from 'react'
import { GameCanvas } from '../../games/engine/GameCanvas'
import { createGojoConfig } from '../../games/gojo-infinity/gojoGame'

export function GojoGamePage() {
  const createConfig = useMemo(
    () => (parent: HTMLElement, onEnd: Parameters<typeof createGojoConfig>[1]) =>
      createGojoConfig(parent, onEnd),
    []
  )
  return (
    <GameCanvas
      createConfig={createConfig}
      gameId="gojo"
      title="Infinity Defense"
      color="#00F5FF"
    />
  )
}
