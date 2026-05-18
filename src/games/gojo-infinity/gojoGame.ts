import Phaser from 'phaser'
import type { GameResult } from '../../types'

export function createGojoConfig(
  parent: HTMLElement,
  onEndCallback: (r: GameResult) => void
): Phaser.Types.Core.GameConfig {
  class GojoScene extends Phaser.Scene {
    private core!: Phaser.GameObjects.Arc
    private coreHp = 100
    private score = 0
    private ended = false
    private freezeReady = true
    private shield!: Phaser.GameObjects.Arc
    private player!: Phaser.GameObjects.Arc

    create() {
      this.add.text(400, 16, 'INFINITY DEFENSE', { fontSize: '18px', color: '#00F5FF' }).setOrigin(0.5)
      this.add.text(400, 40, 'WASD move · F freeze · Protect core', { fontSize: '11px', color: '#666' }).setOrigin(0.5)

      this.core = this.add.circle(400, 225, 20, 0x00f5ff)
      this.player = this.add.circle(400, 225, 14, 0xffffff)
      this.shield = this.add.circle(400, 225, 60, 0x00f5ff, 0.15)
      this.shield.setStrokeStyle(2, 0x00f5ff, 0.6)

      this.physics.add.existing(this.player)
      const pb = this.player.body as Phaser.Physics.Arcade.Body
      pb.setCollideWorldBounds(true)

      const enemies = this.add.group()
      const hpText = this.add.text(12, 12, 'Core: 100', { fontSize: '16px', color: '#00F5FF' })
      const scoreText = this.add.text(12, 36, '0', { fontSize: '16px', color: '#fff' })

      const kb = this.input.keyboard
      if (!kb) return
      const cursors = kb.createCursorKeys()
      const wasd = kb.addKeys('W,A,S,D') as Record<string, Phaser.Input.Keyboard.Key>

      let frozen = false
      this.input.keyboard?.on('keydown-F', () => {
        if (!this.freezeReady || this.ended) return
        this.freezeReady = false
        frozen = true
        this.add.text(400, 100, 'TIME FREEZE', { fontSize: '20px', color: '#fff' }).setOrigin(0.5)
        this.time.delayedCall(3000, () => {
          frozen = false
          this.time.delayedCall(8000, () => { this.freezeReady = true })
        })
      })

      this.time.addEvent({
        delay: 1500,
        loop: true,
        callback: () => {
          if (this.ended) return
          const e = this.add.circle(Math.random() > 0.5 ? -20 : 820, 80 + Math.random() * 300, 10, 0xff4444)
          this.physics.add.existing(e)
          const eb = e.body as Phaser.Physics.Arcade.Body
          const spd = frozen ? 20 : 120
          eb.setVelocity((400 - e.x) * 0.15 * (spd / 120), (225 - e.y) * 0.15 * (spd / 120))
          enemies.add(e)
        },
      })

      this.time.addEvent({
        delay: 100,
        loop: true,
        callback: () => {
          if (this.ended) return
          const speed = 180
          pb.setVelocity(0, 0)
          if (cursors.left.isDown || wasd.A.isDown) pb.setVelocityX(-speed)
          if (cursors.right.isDown || wasd.D.isDown) pb.setVelocityX(speed)
          if (cursors.up.isDown || wasd.W.isDown) pb.setVelocityY(-speed)
          if (cursors.down.isDown || wasd.S.isDown) pb.setVelocityY(speed)

          this.shield.setPosition(this.player.x, this.player.y)

          enemies.children.each((child) => {
            const e = child as Phaser.GameObjects.Arc
            const dist = Phaser.Math.Distance.Between(e.x, e.y, this.player.x, this.player.y)
            if (dist < 80 && !frozen) {
              const eb = e.body as Phaser.Physics.Arcade.Body
              eb.velocity.scale(0.3)
            }
            const coreDist = Phaser.Math.Distance.Between(e.x, e.y, 400, 225)
            if (coreDist < 25) {
              e.destroy()
              this.coreHp -= 8
              hpText.setText(`Core: ${this.coreHp}`)
              if (this.coreHp <= 0) this.finish()
            }
            if (e.x < -30 || e.x > 830 || e.y < -30 || e.y > 480) e.destroy()
          })

          this.score += 0.5
          scoreText.setText(String(Math.floor(this.score)))
        },
      })

      this.time.delayedCall(45000, () => {
        if (!this.ended) this.finish()
      })
    }

    finish() {
      if (this.ended) return
      this.ended = true
      onEndCallback({ gameId: 'gojo', score: Math.floor(this.score) + this.coreHp })
    }
  }

  return {
    type: Phaser.AUTO,
    parent,
    width: 800,
    height: 450,
    backgroundColor: '#050a15',
    physics: { default: 'arcade' },
    scene: GojoScene,
  }
}
