import Phaser from 'phaser'
import type { GameResult } from '../../types'

export function createLuffyConfig(
  parent: HTMLElement,
  onEndCallback: (r: GameResult) => void
): Phaser.Types.Core.GameConfig {
  class LuffyScene extends Phaser.Scene {
    private score = 0
    private hits = 0
    private maxHits = 15
    private ended = false
    private line!: Phaser.GameObjects.Line
    private dragging = false
    private origin = { x: 80, y: 350 }

    create() {
      this.add.text(400, 20, 'STRETCH BATTLE', { fontSize: '18px', color: '#FF1744' }).setOrigin(0.5)
      this.add.text(400, 44, 'Drag from pirate · release to punch', { fontSize: '11px', color: '#666' }).setOrigin(0.5)

      this.add.circle(this.origin.x, this.origin.y, 20, 0xff1744)
      this.line = this.add.line(0, 0, this.origin.x, this.origin.y, this.origin.x, this.origin.y, 0xffd600)
      this.line.setLineWidth(6)

      const scoreText = this.add.text(12, 12, 'Hits: 0/15', { fontSize: '18px', color: '#FFD600' })
      const targets: Phaser.GameObjects.Arc[] = []

      const spawnTarget = () => {
        const t = this.add.circle(200 + Math.random() * 550, 80 + Math.random() * 250, 18, 0x44aa44)
        targets.push(t)
      }
      for (let i = 0; i < 5; i++) spawnTarget()

      this.input.on('pointerdown', (p: Phaser.Input.Pointer) => {
        if (Phaser.Math.Distance.Between(p.x, p.y, this.origin.x, this.origin.y) < 50) {
          this.dragging = true
        }
      })

      this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
        if (!this.dragging) return
        this.line.setTo(this.origin.x, this.origin.y, p.x, p.y)
      })

      this.input.on('pointerup', (p: Phaser.Input.Pointer) => {
        if (!this.dragging || this.ended) return
        this.dragging = false

        targets.forEach((t) => {
          if (!t.active) return
          const dist = Phaser.Math.Distance.Between(p.x, p.y, t.x, t.y)
          if (dist < 40) {
            t.destroy()
            this.hits++
            this.score += 100
            scoreText.setText(`Hits: ${this.hits}/${this.maxHits}`)
            this.cameras.main.flash(100, 255, 100, 0)
            this.add.text(t.x, t.y - 30, 'POW!', { fontSize: '16px', color: '#FFD600' })
            if (targets.filter((x) => x.active).length < 3) spawnTarget()
          }
        })

        this.line.setTo(this.origin.x, this.origin.y, this.origin.x, this.origin.y)

        if (this.hits >= this.maxHits) {
          this.ended = true
          this.add.text(400, 225, 'KING OF PIRATES!', { fontSize: '28px', color: '#FF1744' }).setOrigin(0.5)
          this.time.delayedCall(800, () => onEndCallback({ gameId: 'luffy', score: this.score }))
        }
      })
    }
  }

  return {
    type: Phaser.AUTO,
    parent,
    width: 800,
    height: 450,
    backgroundColor: '#150508',
    scene: LuffyScene,
  }
}
