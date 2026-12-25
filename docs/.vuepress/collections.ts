/**
 * 内容集合配置
 * @see https://theme-plume.vuejs.press/guide/collection/ 配置说明
 *
 * 该文件在 `.vuepress/plume.config.ts` 中被引入使用。
 *
 * 请先在这里配置好集合，再启动 vuepress。
 * 主题启动时会读取这里的配置，并为对应目录下的 Markdown 自动生成永久链接。
 *
 * 集合类型为 `post` 时表示文档列表型（无侧边栏，带文章列表页），
 * 适合博客、专栏这类相对零散的内容聚合。
 *
 * 集合类型为 `doc` 时表示文档型（带侧边栏导航），
 * 适合笔记、知识库、产品文档这类强关联、成体系的内容。
 * 若侧边栏没有出现，请检查配置是否正确，以及 Markdown 里的 permalink
 * 是否以对应集合配置的 link 为前缀。
 */
import { defineCollection, defineCollections } from 'vuepress-theme-plume'

const blog = defineCollection({
  type: 'post',
  dir: 'blog',
  title: '博客',
  link: '/blog/',
})

const demoDoc = defineCollection({
  type: 'doc',
  dir: 'demo',
  linkPrefix: '/demo',
  title: '示例',
  sidebar: ['', 'foo', 'bar'],
  // 根据文件结构自动生成侧边栏
  // sidebar: 'auto',
})

export default defineCollections([
  blog,
  demoDoc,
])
