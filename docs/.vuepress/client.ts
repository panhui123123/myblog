import { defineClientConfig } from 'vuepress/client'
import './theme/styles/custom.css'
import HeroTypewriter from './theme/components/HeroTypewriter.vue'
import ViewCounter from './theme/components/ViewCounter.vue'

export default defineClientConfig({
  enhance({ app }) {
    // 这里可以注册全局组件等
  },
  // 根组件：文章浏览量 + 首页副标题打字机（不改变页面结构）
  rootComponents: [ViewCounter, HeroTypewriter],
})
