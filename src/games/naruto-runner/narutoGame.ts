import Phaser from 'phaser'
import type { GameResult } from '../../types'

export function createNarutoConfig(
  parent: HTMLElement,
  onEndCallback: (r: GameResult) => void
): Phaser.Types.Core.GameConfig {
  class NarutoScene extends Phaser.Scene {
    private player!: Phaser.GameObjects.Rectangle
    private obstacles!: Phaser.GameObjects.Group
    private ramen!: Phaser.GameObjects.Group
    private score = 0
    private speed = 300
    private ended = false
    private scoreText!: Phaser.GameObjects.Text

    create() {
      this.add.text(400, 24, 'SHADOW CLONE RUNNER', { fontSize: '18px', color: '#FF6B00' }).setOrigin(0.5)
      this.add.text(400, 48, 'SPACE / TAP to jump', { fontSize: '11px', color: '#666' }).setOrigin(0.5)

      const ground = this.add.rectangle(400, 420, 800, 40, 0x000000, 0)
      this.physics.add.existing(ground, true)

      this.player = this.add.rectangle(100, 360, 36, 36, 0xff6b00)
      this.physics.add.existing(this.player)
      const pb = this.player.body as Phaser.Physics.Arcade.Body
      pb.setGravityY(900)
      pb.setCollideWorldBounds(true)
      this.physics.add.collider(this.player, ground)

      this.obstacles = this.add.group()
      this.ramen = this.add.group()
      this.scoreText = this.add.text(12, 12, '0', { fontSize: '20px', color: '#FF6B00' })

      this.physics.add.overlap(this.player, this.ramen, (_, r) => {
        r.destroy()
        this.score += 50
      })
      this.physics.add.overlap(this.player, this.obstacles, () => this.finish())

      const jump = () => {
        if (pb.blocked.down) pb.setVelocityY(-420)
      }
      this.input.keyboard?.on('keydown-SPACE', jump)
      this.input.keyboard?.on('keydown-UP', jump)
      this.input.on('pointerdown', jump)

      this.time.addEvent({ delay: 1400, callback: () => this.spawnObs(), loop: true })
      this.time.addEvent({ delay: 2200, callback: () => this.spawnFood(), loop: true })
    }

    spawnObs() {
      if (this.ended) return
      const o = this.add.rectangle(820, 370, 28, 45, 0x4444aa)
      this.physics.add.existing(o)
      ;(o.body as Phaser.Physics.Arcade.Body).setVelocityX(-this.speed)
      this.obstacles.add(o)
    }

    spawnFood() {
      if (this.ended) return
      const r = this.add.circle(820, 300, 10, 0xffd700)
      this.physics.add.existing(r)
      ;(r.body as Phaser.Physics.Arcade.Body).setVelocityX(-this.speed * 0.9)
      this.ramen.add(r)
    }

    update(_t: number, dt: number) {
      if (this.ended) return
      this.score += dt * 0.02
      this.scoreText.setText(String(Math.floor(this.score)))
      if (Math.floor(this.score) % 300 === 0 && this.score > 50) this.speed += 5
      ;[this.obstacles, this.ramen].forEach((g) =>
        g.children.each((c) => {
          if ((c as Phaser.GameObjects.GameObject & { x: number }).x < -40) c.destroy()
        })
      )
    }

    finish() {
      if (this.ended) return
      this.ended = true
      this.physics.pause()
      this.time.delayedCall(400, () => onEndCallback({ gameId: 'naruto', score: Math.floor(this.score) }))
    }
  }

  return {
    type: Phaser.AUTO,
    parent,
    width: 800,
    height: 450,
    backgroundColor: '#0a0505',
    physics: { default: 'arcade' },
    scene: NarutoScene,
  }
}
