<script setup lang="ts">
/**
 * 首页主标题打字机效果（客户端根组件，不占页面结构）
 * - 主标题（hero-name）每次进入首页时逐字打出一次，打完保持静态，不循环
 * - 文案自动读取 docs/README.md 的 hero.name，不用在这里重复维护
 * - 系统开启「减弱动态效果」时自动跳过，直接显示完整标题
 */
import { onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vuepress/client'

const TYPE_DELAY = 160 // 每字打出间隔 ms

const route = useRoute()

let timer: number | undefined
let stopWatch: (() => void) | undefined
let target: HTMLElement | null = null
let active = false
let originalText = ''

function clearTimer() {
  if (timer !== undefined) {
    window.clearTimeout(timer)
    timer = undefined
  }
}

function cleanup(restore = true) {
  clearTimer()
  active = false
  if (target) {
    if (restore)
      target.textContent = originalText
    target.classList.remove('hero-typewriter', 'hero-typewriter-done')
  }
  target = null
}

function typeNext(chars: string[], index: number) {
  if (!active || !target)
    return
  index++
  target.textContent = chars.slice(0, index).join('')
  if (index >= chars.length) {
    // 打完一次就停下，光标淡出，保留完整标题（不循环）
    target.classList.add('hero-typewriter-done')
    return
  }
  timer = window.setTimeout(() => typeNext(chars, index), TYPE_DELAY)
}

function startWhenReady(attempt = 0) {
  if (route.path !== '/')
    return

  const title = document.querySelector('.vp-home-banner .hero-name') as HTMLElement | null
  if (!title || !title.textContent?.trim()) {
    // 页面 DOM 还没渲染好时稍等重试
    if (attempt < 20)
      timer = window.setTimeout(() => startWhenReady(attempt + 1), 50)
    return
  }

  // 尊重系统「减弱动态效果」
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
    return

  target = title
  originalText = title.textContent.trim()
  const chars = Array.from(originalText)

  title.classList.add('hero-typewriter')
  active = true
  // 清空后从第一个字开始打；打完一次后停止（不循环）
  title.textContent = ''
  timer = window.setTimeout(() => typeNext(chars, 0), 120)
}

onMounted(() => {
  startWhenReady()
  stopWatch = watch(
    () => route.path,
    (path) => {
      cleanup()
      if (path === '/')
        window.setTimeout(() => startWhenReady(), 60)
    },
    { flush: 'post' },
  )
})

onUnmounted(() => {
  stopWatch?.()
  cleanup()
})
</script>

<template>
  <span class="hero-typewriter-anchor" hidden />
</template>
