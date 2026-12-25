<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

interface Star {
  x: number
  y: number
  r: number
  base: number
  amp: number
  phase: number
  speed: number
  color: string
  vx: number
  vy: number
  glow: boolean
}

interface Meteor {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  len: number
  width: number
}

const props = withDefaults(defineProps<{
  /** 星星密度倍数 */
  density?: number
  /** 流星出现频率倍数 */
  meteorRate?: number
}>(), {
  density: 1,
  meteorRate: 1,
})

const canvasRef = ref<HTMLCanvasElement | null>(null)

let ctx: CanvasRenderingContext2D | null = null
let raf = 0
let w = 0
let h = 0
let dpr = 1
let stars: Star[] = []
let meteors: Meteor[] = []
let nextMeteorAt = 0
let startTime = 0
let lastTs = 0
let reduceMotion = false
let resizeTimer: number | undefined

const STAR_COLORS = [
  { c: '#ffffff', weight: 6 },
  { c: '#ffe9c4', weight: 3 },
  { c: '#ffd6a0', weight: 2 },
  { c: '#cfe0ff', weight: 2 },
  { c: '#f6e0ff', weight: 1 },
]

function pickColor() {
  const total = STAR_COLORS.reduce((sum, item) => sum + item.weight, 0)
  let r = Math.random() * total
  for (const item of STAR_COLORS) {
    r -= item.weight
    if (r <= 0) return item.c
  }
  return '#ffffff'
}

function createStars() {
  const count = Math.max(80, Math.round((w * h) / 7000 * props.density))
  stars = Array.from({ length: count }, () => {
    const bright = Math.random() < 0.12
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      r: bright ? 1.2 + Math.random() * 1.1 : 0.4 + Math.random() * 0.8,
      base: 0.35 + Math.random() * 0.35,
      amp: 0.2 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 1.4,
      color: pickColor(),
      vx: (Math.random() - 0.5) * 3,
      vy: (Math.random() - 0.5) * 2,
      glow: bright,
    }
  })
}

function resize() {
  const canvas = canvasRef.value
  if (!canvas) return
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  w = canvas.clientWidth
  h = canvas.clientHeight
  canvas.width = Math.round(w * dpr)
  canvas.height = Math.round(h * dpr)
  ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  createStars()
}

function paintBase() {
  if (!ctx) return
  const g = ctx.createLinearGradient(0, 0, 0, h)
  g.addColorStop(0, '#050817')
  g.addColorStop(0.45, '#0c1330')
  g.addColorStop(0.8, '#14183a')
  g.addColorStop(1, '#0a0f22')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)

  // 星云柔光：紫、暖橙、蓝、地平线暖光
  const blobs: [number, number, number, string][] = [
    [0.22, 0.32, 0.55, 'rgba(98, 80, 170, 0.26)'],
    [0.78, 0.62, 0.48, 'rgba(196, 128, 86, 0.16)'],
    [0.58, 0.12, 0.42, 'rgba(74, 118, 208, 0.16)'],
    [0.5, 1.02, 0.62, 'rgba(226, 152, 92, 0.16)'],
  ]
  for (const [bx, by, br, color] of blobs) {
    const cx = bx * w
    const cy = by * h
    const radius = br * Math.max(w, h)
    const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius)
    rg.addColorStop(0, color)
    rg.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = rg
    ctx.fillRect(0, 0, w, h)
  }
}

function spawnMeteor(now: number) {
  const rightward = Math.random() > 0.5
  const speed = 360 + Math.random() * 260
  const angle = (rightward ? 0.55 : Math.PI - 0.55) + (Math.random() - 0.5) * 0.25
  meteors.push({
    x: rightward ? w * (0.15 + Math.random() * 0.55) : w * (0.35 + Math.random() * 0.6),
    y: Math.random() * h * 0.45,
    vx: Math.cos(angle) * speed,
    vy: Math.abs(Math.sin(angle)) * speed,
    life: 0,
    maxLife: 0.9 + Math.random() * 0.7,
    len: 110 + Math.random() * 110,
    width: 1.4 + Math.random() * 1.2,
  })
  nextMeteorAt = now + (2.2 + Math.random() * 4.5) / Math.max(0.2, props.meteorRate)
}

function draw(time: number, dt: number) {
  if (!ctx) return
  paintBase()

  for (const s of stars) {
    s.x += s.vx * dt
    s.y += s.vy * dt
    if (s.x < -4) s.x = w + 4
    else if (s.x > w + 4) s.x = -4
    if (s.y < -4) s.y = h + 4
    else if (s.y > h + 4) s.y = -4

    const alpha = Math.max(0, Math.min(1, s.base + s.amp * Math.sin(time * s.speed + s.phase)))
    ctx.globalAlpha = alpha
    ctx.fillStyle = s.color
    ctx.beginPath()
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
    ctx.fill()

    if (s.glow) {
      const halo = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 5)
      halo.addColorStop(0, s.color)
      halo.addColorStop(1, 'rgba(255, 255, 255, 0)')
      ctx.globalAlpha = alpha * 0.22
      ctx.fillStyle = halo
      ctx.beginPath()
      ctx.arc(s.x, s.y, s.r * 5, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  if (time > nextMeteorAt) spawnMeteor(time)

  for (let i = meteors.length - 1; i >= 0; i--) {
    const m = meteors[i]
    m.life += dt
    if (m.life >= m.maxLife) {
      meteors.splice(i, 1)
      continue
    }
    m.x += m.vx * dt
    m.y += m.vy * dt

    const progress = m.life / m.maxLife
    const fade = Math.sin(Math.PI * progress)
    const speed = Math.hypot(m.vx, m.vy) || 1
    const tx = m.x - (m.vx / speed) * m.len
    const ty = m.y - (m.vy / speed) * m.len
    const grad = ctx.createLinearGradient(m.x, m.y, tx, ty)
    grad.addColorStop(0, 'rgba(255, 244, 222, ' + (0.95 * fade).toFixed(3) + ')')
    grad.addColorStop(0.35, 'rgba(255, 220, 168, ' + (0.5 * fade).toFixed(3) + ')')
    grad.addColorStop(1, 'rgba(255, 220, 168, 0)')
    ctx.globalAlpha = 1
    ctx.strokeStyle = grad
    ctx.lineWidth = m.width
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(m.x, m.y)
    ctx.lineTo(tx, ty)
    ctx.stroke()
  }
  ctx.globalAlpha = 1
}

function loop(ts: number) {
  const time = (ts - startTime) / 1000
  const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016)
  lastTs = ts
  draw(time, dt)
  raf = window.requestAnimationFrame(loop)
}

function onResize() {
  window.clearTimeout(resizeTimer)
  resizeTimer = window.setTimeout(() => {
    resize()
    if (reduceMotion) {
      meteors.push({ x: w * 0.7, y: h * 0.28, vx: -180, vy: 110, life: 0.45, maxLife: 0.9, len: 150, width: 1.6 })
      draw(2, 0)
    }
  }, 120)
}

onMounted(() => {
  resize()
  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  startTime = performance.now()
  if (reduceMotion) {
    // 静态模式：只画一帧 + 一颗点缀流星
    meteors.push({ x: w * 0.7, y: h * 0.28, vx: -180, vy: 110, life: 0.45, maxLife: 0.9, len: 150, width: 1.6 })
    draw(2, 0)
  }
  else {
    nextMeteorAt = 1.6
    raf = window.requestAnimationFrame(loop)
  }
  window.addEventListener('resize', onResize)
})

onUnmounted(() => {
  window.cancelAnimationFrame(raf)
  window.clearTimeout(resizeTimer)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <div class="starry-sky" aria-hidden="true">
    <canvas ref="canvasRef" />
  </div>
</template>

<style scoped>
.starry-sky {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.starry-sky canvas {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
