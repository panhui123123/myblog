/**
 * 顶部导航栏配置
 * @see https://theme-plume.vuejs.press/config/navigation/ 配置说明
 *
 * 该文件在 `.vuepress/plume.config.ts` 中被引入使用。
 */

import { defineNavbarConfig } from 'vuepress-theme-plume'

export default defineNavbarConfig([
  { text: '首页', link: '/' },
  { text: '博客', link: '/blog/' },
  { text: '标签', link: '/blog/tags/' },
  { text: '归档', link: '/blog/archives/' },
  {
    text: '笔记',
    items: [{ text: '示例', link: '/demo/README.md' }],
  },
])
