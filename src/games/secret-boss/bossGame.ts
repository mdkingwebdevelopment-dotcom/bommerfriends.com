import Phaser from 'phaser'
import type { GameResult } from '../../types'

export function createBossConfig(
  parent: HTMLElement,
  onEndCallback: (r: GameResult) => void
): Phaser.Types.Core.GameConfig {
  class BossScene extends Phaser.Scene {
    private bossHp = 500
    private combo = 0
    private score = 0
    private ended = false

    create() {
      this.add.text(400, 16, 'NAANGA 5 PERU — FINAL BATTLE', { fontSize: '16px', color: '#ff0044' }).setOrigin(0.5)
      this.add.text(400, 38, 'Keys 1-5: Squad attacks · Build combo for ULTIMATE', { fontSize: '10px', color: '#888' }).setOrigin(0.5)

      const boss = this.add.rectangle(400, 180, 120, 120, 0x330033)
      boss.setStrokeStyle(3, 0xff00ff)
      const hpBar = this.add.rectangle(400, 60, 400, 12, 0x222222)
      const hpFill = this.add.rectangle(200, 60, 400, 10, 0xff0044).setOrigin(0, 0.5)
      const comboText = this.add.text(12, 12, 'Team Combo: 0', { fontSize: '14px', color: '#00F5FF' })

      const attack = (color: number, label: string) => {
        if (this.ended) return
        this.combo++
        this.score += 25 * this.combo
        comboText.setText(`Team Combo: ${this.combo}`)
        this.bossHp -= 15 + this.combo * 3
        hpFill.width = Math.max(0, (this.bossHp / 500) * 400)
        boss.setTint(color)
        this.time.delayedCall(100, () => boss.clearTint())
        this.add.text(400, 280, label, { fontSize: '14px', color: '#fff' }).setOrigin(0.5).setAlpha(0.8)
        this.cameras.main.shake(80, 0.008)
        this.tweens.add({ targets: boss, x: boss.x + (Math.random() - 0.5) * 20, duration: 50, yoyo: true })

        if (this.combo >= 20) {
          this.add.text(400, 225, 'ULTIMATE: SQUAD ASSEMBLE!', { fontSize: '22px', color: '#FFD700' }).setOrigin(0.5)
          this.bossHp -= 150
          hpFill.width = Math.max(0, (this.bossHp / 500) * 400)
          this.combo = 0
          window.dispatchEvent(new CustomEvent('squad-ultimate'))
        }

        if (this.bossHp <= 0) this.win()
      }

      const keys = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE']
      const colors = [0xff6b00, 0x7b2fff, 0x00f5ff, 0xdc143c, 0xff1744]
      this.input.keyboard?.on('keydown-ONE', () => attack(colors[0], 'Blaze Fox!'))
      this.input.keyboard?.on('keydown-TWO', () => attack(colors[1], 'Storm Raven!'))
      this.input.keyboard?.on('keydown-THREE', () => attack(colors[2], 'Infinity Sage!'))
      this.input.keyboard?.on('keydown-FOUR', () => attack(colors[3], 'Crimson Mind!'))
      this.input.keyboard?.on('keydown-FIVE', () => attack(colors[4], 'Rubber King!'))

      ;[0, 1, 2, 3, 4].forEach((i) => {
        const btn = this.add.rectangle(80 + i * 150, 400, 120, 36, colors[i], 0.5)
        btn.setInteractive()
        btn.on('pointerdown', () => attack(colors[i], keys[i]))
      })

      this.time.addEvent({
        delay: 2000,
        loop: true,
        callback: () => {
          if (this.ended) return
          this.combo = Math.max(0, this.combo - 1)
          comboText.setText(`Team Combo: ${this.combo}`)
          boss.setFillStyle(0x440044)
        },
      })
    }

    win() {
      if (this.ended) return
      this.ended = true
      this.add.text(400, 225, 'GLITCH MONSTER DEFEATED!', { fontSize: '24px', color: '#00F5FF' }).setOrigin(0.5)
      this.time.delayedCall(1000, () => onEndCallback({ gameId: 'boss', score: this.score + 5000 }))
    }
  }

  return {
    type: Phaser.AUTO,
    parent,
    width: 800,
    height: 450,
    backgroundColor: '#0a000a',
    scene: BossScene,
  }
}
