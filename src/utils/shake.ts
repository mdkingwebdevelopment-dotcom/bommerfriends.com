import gsap from 'gsap'

export function screenShake(intensity = 0.5, duration = 0.4) {
  const el = document.getElementById('app-root')
  if (!el) return
  gsap.to(el, {
    x: () => (Math.random() - 0.5) * 20 * intensity,
    y: () => (Math.random() - 0.5) * 20 * intensity,
    duration: 0.05,
    repeat: Math.floor(duration / 0.05),
    yoyo: true,
    onComplete: () => gsap.set(el, { x: 0, y: 0 }),
  })
}
