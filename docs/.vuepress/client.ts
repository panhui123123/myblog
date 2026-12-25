import { defineClientConfig } from 'vuepress/client'
import './theme/styles/custom.css'
import StarrySky from './theme/components/StarrySky.vue'

export default defineClientConfig({
  enhance({ app }) {
    // 注册星空背景组件，供首页 hero 的 effect 使用
    app.component('StarrySky', StarrySky)
  },
})
