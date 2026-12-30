<script setup lang="ts">
/**
 * 文章浏览量（客户端根组件，不占页面结构）
 * 逻辑：
 *   - 进入 /blog/ 下的文章详情页时，请求 /api/views?path=<当前路径>（EdgeOne Edge Function + KV 计数）
 *   - 把结果注入到文章标题下方的 .vp-doc-meta 区域（与阅读时长、标签、时间同一行）
 *   - 本地开发（localhost / 127.0.0.1，无 /api 函数）时用 localStorage 模拟，方便看效果
 */
import { onMounted, onUnmounted, watch } from 'vue'
import { useRoute, withBase } from 'vuepress/client'

const route = useRoute()

// 博客列表/聚合页面，不算文章详情
const LIST_PATHS = new Set(['/blog/', '/blog/tags/', '/blog/archives/', '/blog/categories/'])

let started = false
let currentPath = ''
let requestId = 0

function normalizePath(path: string) {
  return path.endsWith('/') ? path : `${path}/`
}

function isArticlePath(path: string) {
  const p = normalizePath(path)
  if (!p.startsWith('/blog/'))
    return false
  if (LIST_PATHS.has(p))
    return false
  if (p.startsWith('/blog/tags/') || p.startsWith('/blog/categories/'))
    return false
  return true
}

function formatCount(n: number) {
  if (n >= 10000)
    return `${(n / 10000).toFixed(1).replace(/\.0$/, '')}万`
  return String(n)
}

function createEyeIcon() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('width', '14')
  svg.setAttribute('height', '14')
  svg.setAttribute('class', 'icon view-count-icon')
  svg.setAttribute('aria-hidden', 'true')
  svg.innerHTML = '<path fill="currentColor" d="M12 5C6.5 5 2.4 9.4 1 12c1.4 2.6 5.5 7 11 7s9.6-4.4 11-7c-1.4-2.6-5.5-7-11-7Zm0 11.5A4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 0 1 0 9Zm0-2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/>'
  return svg
}

async function getCount(path: string): Promise<number | null> {
  try {
    const url = `${withBase('/api/views')}?path=${encodeURIComponent(normalizePath(path))}`
    const res = await fetch(url, { headers: { Accept: 'application/json' }, cache: 'no-store' })
    if (res.ok) {
      const data = await res.json()
      if (data && typeof data.count === 'number')
        return data.count
    }
  }
  catch {
    // 接口不可用（例如本地 dev 没有 Edge Function），继续走本地模拟
  }

  // 仅本地预览兜底：用 localStorage 模拟计数，不影响线上真实数据
  if (typeof location !== 'undefined' && (location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    const key = `mock-views:${normalizePath(path)}`
    const next = Number(localStorage.getItem(key) || '0') + 1
    localStorage.setItem(key, String(next))
    return next
  }
  return null
}

async function renderFor(path: string) {
  if (typeof document === 'undefined')
    return

  currentPath = path
  const id = ++requestId

  // 清理旧节点
  document.querySelectorAll('.view-count').forEach(el => el.remove())

  if (!isArticlePath(path))
    return

  // 等页面 DOM 渲染出 .vp-doc-meta（路由切换/首屏 hydration 可能有延迟）
  let meta: Element | null = null
  for (let i = 0; i < 20; i++) {
    meta = document.querySelector('.vp-doc-meta')
    if (meta)
      break
    await new Promise(resolve => setTimeout(resolve, 50))
  }
  if (!meta || id !== requestId || currentPath !== path)
    return

  const count = await getCount(path)
  if (count === null || id !== requestId || currentPath !== path)
    return

  // 再次确认当前页面没有被切换
  const liveMeta = document.querySelector('.vp-doc-meta')
  if (!liveMeta)
    return

  const p = document.createElement('p')
  p.className = 'view-count'
  p.title = '本文浏览量'
  p.appendChild(createEyeIcon())

  const num = document.createElement('span')
  num.className = 'view-count-num'
  num.textContent = formatCount(count)
  p.appendChild(num)

  const label = document.createElement('span')
  label.textContent = '次浏览'
  p.appendChild(label)

  liveMeta.prepend(p)
}

let stopWatch: (() => void) | undefined

onMounted(() => {
  if (started)
    return
  started = true
  // 首屏注入（放到下一个宏任务，避开 hydration 覆盖）
  window.setTimeout(() => void renderFor(route.path), 0)
  stopWatch = watch(
    () => route.path,
    (path, oldPath) => {
      if (path !== oldPath)
        void renderFor(path)
    },
    { flush: 'post' },
  )
})

onUnmounted(() => {
  stopWatch?.()
  document.querySelectorAll('.view-count').forEach(el => el.remove())
})
</script>

<template>
  <span class="view-counter-anchor" hidden />
</template>
