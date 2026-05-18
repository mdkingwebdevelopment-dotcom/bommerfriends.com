import { useCallback, useRef, useState } from 'react'

export function useAudio() {
  const [muted, setMuted] = useState(true)
  const ctxRef = useRef<AudioContext | null>(null)

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext()
    }
    return ctxRef.current
  }, [])

  const playTone = useCallback(
    (freq: number, duration = 0.15, type: OscillatorType = 'sine') => {
      if (muted) return
      try {
        const ctx = getCtx()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = type
        osc.frequency.value = freq
        gain.gain.setValueAtTime(0.08, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start()
        osc.stop(ctx.currentTime + duration)
      } catch {
        /* autoplay blocked */
      }
    },
    [muted, getCtx]
  )

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      if (m) {
        getCtx().resume()
        playTone(440, 0.1)
      }
      return !m
    })
  }, [getCtx, playTone])

  return { muted, toggleMute, playTone }
}
