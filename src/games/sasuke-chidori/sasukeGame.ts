import Phaser from 'phaser'
import type { GameResult } from '../../types'

export function createSasukeConfig(
  parent: HTMLElement,
  onEndCallback: (r: GameResult) => void
): Phaser.Types.Core.GameConfig {
  class SasukeScene extends Phaser.Scene {
    private combo = 0
    private maxCombo = 0
    private score = 0
    private timeLeft = 30
    private ended = false
    private targets: Phaser.GameObjects.Arc[] = []

    create() {
      this.add.text(400, 20, 'CHIDORI STRIKE', { fontSize: '18px', color: '#7B2FFF' }).setOrigin(0.5)
      this.add.text(400, 44, 'Click targets fast!', { fontSize: '11px', color: '#666' }).setOrigin(0.5)

      const comboText = this.add.text(12, 12, 'Combo: 0', { fontSize: '16px', color: '#7B2FFF' })
      const scoreText = this.add.text(12, 36, 'Score: 0', { fontSize: '16px', color: '#00D4FF' })
      const timerText = this.add.text(700, 12, '30s', { fontSize: '16px', color: '#fff' })

      const spawn = () => {
        if (this.ended) return
        this.targets.forEach((t) => t.destroy())
        this.targets = []
        const x = 80 + Math.random() * 640
        const y = 80 + Math.random() * 280
        const t = this.add.circle(x, y, 22 + Math.random() * 15, 0x7b2fff)
        t.setInteractive()
        t.on('pointerdown', () => {
          if (this.ended) return
          this.combo++
          this.maxCombo = Math.max(this.maxCombo, this.combo)
          this.score += 10 + this.combo * 2
          comboText.setText(`Combo: ${this.combo}`)
          scoreText.setText(`Score: ${this.score}`)
          this.add.circle(x, y, 40, 0x00d4ff, 0.5).setAlpha(0)
          t.destroy()
          this.targets = this.targets.filter((o) => o !== t)
          if (this.combo >= 15) {
            this.cameras.main.shake(200, 0.01)
            this.add.text(400, 225, 'SLOW-MO FINISHER!', { fontSize: '22px', color: '#00D4FF' }).setOrigin(0.5)
          }
          this.time.delayedCall(400 + Math.random() * 400, spawn)
        })
        this.targets.push(t)
        this.time.delayedCall(1200 - Math.min(this.combo * 30, 600), () => {
          if (t.active) {
            this.combo = 0
            comboText.setText('Combo: 0')
            t.destroy()
            spawn()
          }
        })
      }
      spawn()

      this.time.addEvent({
        delay: 1000,
        repeat: 29,
        callback: () => {
          this.timeLeft--
          timerText.setText(`${this.timeLeft}s`)
          if (this.timeLeft <= 0) this.finish()
        },
      })
    }

    finish() {
      if (this.ended) return
      this.ended = true
      onEndCallback({ gameId: 'sasuke', score: this.score, combo: this.maxCombo })
    }
  }

  return {
    type: Phaser.AUTO,
    parent,
    width: 800,
    height: 450,
    backgroundColor: '#0a0515',
    scene: SasukeScene,
  }
}
