/**
 * 主题配置
 * @see https://theme-plume.vuejs.press/config/intro/ 配置说明
 * @see https://theme-plume.vuejs.press/config/theme/ 主题配置项
 *
 * 注意：修改本文件不会重启 vuepress 服务，而是通过热更新生效。
 * 部分配置项不支持热更新，这类配置请放到 `.vuepress/config.ts` 中。
 * 同一个配置项不要同时在两个配置文件里写，本文件的配置会覆盖 config.ts 中的配置。
 */

import { defineThemeConfig } from 'vuepress-theme-plume'
import collections from './collections'
import navbar from './navbar'

/**
 * 主题配置项
 * @see https://theme-plume.vuejs.press/config/theme/
 */
export default defineThemeConfig({
  // 站点 logo（放在 docs/.vuepress/public/ 下的文件用 /文件名 引用）
  logo: '/images/avatar-leslie.jpg',

  // 社交链接，把 link 换成你自己的主页
  social: [
    { icon: 'github', link: 'https://github.com/panhui123123' },
  ],

  /**
   * 博主信息卡片
   * @see https://theme-plume.vuejs.press/config/theme/#profile
   */
  profile: {
    avatar: '/images/avatar-leslie.jpg',
    circle: true,
    name: 'leslie0727的博客',
    description: '想到什么写什么',
  },

  // 关闭文章底部的「贡献者」显示（默认会读取 git 提交人，如 silencepan）
  // 说明：contributors 运行时有效，但主题的 defineThemeConfig 类型声明（ThemeConfig）
  // 漏了这个字段（它定义在 ThemeOptions 里），所以用 ts-expect-error 忽略该类型报错
  // @ts-expect-error contributors 属于 ThemeOptions 字段，主题类型定义未包含
  contributors: false,

  navbar,
  collections,
})
