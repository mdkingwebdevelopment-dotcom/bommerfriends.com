import { useReducedMotion } from '../../hooks/useReducedMotion'

export function WeatherOverlay() {
  const reduced = useReducedMotion()
  if (reduced) return null

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40" aria-hidden>
      <div className="rain-layer" />
      <div className="lightning-flash" />
    </div>
  )
}
