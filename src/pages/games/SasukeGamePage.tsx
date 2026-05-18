import { useMemo } from 'react'
import { GameCanvas } from '../../games/engine/GameCanvas'
import { createSasukeConfig } from '../../games/sasuke-chidori/sasukeGame'

export function SasukeGamePage() {
  const createConfig = useMemo(
    () => (parent: HTMLElement, onEnd: Parameters<typeof createSasukeConfig>[1]) =>
      createSasukeConfig(parent, onEnd),
    []
  )
  return (
    <GameCanvas
      createConfig={createConfig}
      gameId="sasuke"
      title="Chidori Strike"
      color="#7B2FFF"
    />
  )
}
