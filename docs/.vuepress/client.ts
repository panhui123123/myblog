import { defineClientConfig } from 'vuepress/client'
import './theme/styles/custom.css'

export default defineClientConfig({
  enhance({ app }) {
    // 这里可以注册全局组件等
  },
})
