import { defineClientConfig } from 'vuepress/client'
import './theme/styles/custom.css'
import ViewCounter from './theme/components/ViewCounter.vue'

export default defineClientConfig({
  enhance({ app }) {
    // 这里可以注册全局组件等
  },
  // 根组件：仅用于在文章详情页注入浏览量（不改变页面结构）
  rootComponents: [ViewCounter],
})
