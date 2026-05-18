import { useMemo } from 'react'
import { GameCanvas } from '../../games/engine/GameCanvas'
import { createNarutoConfig } from '../../games/naruto-runner/narutoGame'

export function NarutoGamePage() {
  const createConfig = useMemo(
    () => (parent: HTMLElement, onEnd: Parameters<typeof createNarutoConfig>[1]) =>
      createNarutoConfig(parent, onEnd),
    []
  )
  return (
    <GameCanvas
      createConfig={createConfig}
      gameId="naruto"
      title="Shadow Clone Runner"
      color="#FF6B00"
    />
  )
}
