<script setup lang="ts">
/**
 * 星空背景
 * 基于 tsParticles 官方 `stars` 预设（Twinkling night sky）：
 * https://particles.js.org/zh/demos/presets
 * 深空底色 + 星云柔光由 CSS 渐变提供，星星由 tsParticles 渲染。
 */
import type { Container } from '@tsparticles/engine'
import { tsParticles } from '@tsparticles/engine'
import { loadStarsPreset } from '@tsparticles/preset-stars'
import { onMounted, onUnmounted, ref } from 'vue'

const props = withDefaults(defineProps<{
  /** 星星数量 */
  starCount?: number
  /** 是否开启鼠标交互（悬停放大 / 点击增加星星） */
  interactive?: boolean
}>(), {
  starCount: 140,
  interactive: true,
})

const hostRef = ref<HTMLDivElement | null>(null)
let container: Container | undefined
let disposed = false

onMounted(async () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  await loadStarsPreset(tsParticles)
  if (disposed || !hostRef.value)
    return

  container = await tsParticles.load({
    id: 'starry-sky',
    element: hostRef.value,
    options: {
      preset: 'stars',
      fullScreen: { enable: false },
      fpsLimit: 60,
      detectRetina: true,
      // 背景交给外层 CSS 渐变，避免预设的纯黑盖住夜色
      background: { color: 'transparent' },
      particles: {
        number: {
          value: props.starCount,
          density: { enable: true, width: 1920, height: 1080 },
        },
        // 星点配色：白 + 暖金 + 冷蓝 + 淡紫
        paint: {
          fill: {
            color: {
              value: ['#ffffff', '#ffe9c4', '#ffd9a6', '#cfe0ff', '#f4e0ff'],
            },
          },
        },
        size: { value: { min: 0.7, max: 2.2 } },
        move: {
          enable: true,
          speed: 0.12,
        },
        opacity: {
          animation: {
            enable: !reduceMotion,
            speed: 0.7,
            sync: false,
          },
          value: { min: 0.15, max: 1 },
        },
      },
      interactivity: {
        events: {
          onHover: { enable: props.interactive && !reduceMotion, mode: 'bubble' },
          onClick: { enable: props.interactive && !reduceMotion, mode: 'push' },
          resize: { enable: true },
        },
        modes: {
          bubble: { distance: 120, size: 3.4, duration: 2 },
          push: { quantity: 3 },
        },
      },
    },
  })
})

onUnmounted(() => {
  disposed = true
  container?.destroy()
  container = undefined
})
</script>

<template>
  <div class="starry-sky" aria-hidden="true">
    <div ref="hostRef" class="starry-sky-host" />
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
  /* 深空夜色 + 星云柔光 */
  background:
    radial-gradient(60% 55% at 22% 30%, rgba(98, 80, 170, 0.28), transparent 70%),
    radial-gradient(48% 45% at 78% 62%, rgba(196, 128, 86, 0.16), transparent 70%),
    radial-gradient(45% 40% at 58% 10%, rgba(74, 118, 208, 0.16), transparent 70%),
    radial-gradient(65% 55% at 50% 102%, rgba(226, 152, 92, 0.18), transparent 70%),
    linear-gradient(180deg, #050817 0%, #0c1330 45%, #14183a 80%, #0a0f22 100%);
}

.starry-sky-host {
  width: 100%;
  height: 100%;
}
</style>
