/**
 * 站点基础配置
 * @see https://theme-plume.vuejs.press/config/intro/ 配置说明
 * @see https://theme-plume.vuejs.press/config/theme/ 主题配置项
 *
 * 注意：修改本文件会重启 vuepress 服务。
 * 部分配置项不支持热更新，建议放在本文件中配置。
 * 同一个配置项不要同时在两个配置文件里写，本文件的配置会覆盖 plume.config.ts。
 */

import { viteBundler } from '@vuepress/bundler-vite'
import { defineUserConfig } from 'vuepress'
import { plumeTheme } from 'vuepress-theme-plume'

export default defineUserConfig({
  base: '/',
  lang: 'zh-CN',
  title: 'leslie0727的博客',
  description: '一个记录技术与生活的个人博客',

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/plume.svg' }],
  ],

  bundler: viteBundler(),
  shouldPrefetch: false,

  theme: plumeTheme(),
})
