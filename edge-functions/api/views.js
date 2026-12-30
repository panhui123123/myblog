// EdgeOne Makers Edge Function：文章浏览量计数（KV 存储）
// 路由：GET /api/views?path=/blog/life/card/
//
// 使用前需在控制台完成：
//   1. 存储 → KV 存储 → 申请开通 → 创建命名空间（如 views）
//   2. 把命名空间绑定到本项目，变量名填 my_kv（与下面 resolveKV 对应）
// 部署后每次访问该接口，会把对应 path 的计数 +1 并返回 { path, count }

const KEY_PREFIX = 'views_'

// KV key 仅支持数字、字母、下划线（长度 ≤ 512B），这里用 FNV-1a 把路径哈希成十六进制
function toKey(path) {
  let hash = 2166136261
  for (let i = 0; i < path.length; i++) {
    hash ^= path.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return `${KEY_PREFIX}${(hash >>> 0).toString(16)}`
}

// 兼容两种绑定方式：全局变量 my_kv 或 env.my_kv（也兼容绑成 VIEWS_KV / KV）
function resolveKV(env) {
  if (typeof my_kv !== 'undefined' && my_kv)
    return my_kv
  if (env) {
    if (env.my_kv)
      return env.my_kv
    if (env.VIEWS_KV)
      return env.VIEWS_KV
    if (env.KV)
      return env.KV
  }
  return null
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  })
}

export async function onRequestGet(context) {
  const { request, env } = context
  const url = new URL(request.url)
  let path = url.searchParams.get('path') || ''
  if (!path.startsWith('/'))
    path = `/${path}`

  // 只统计 /blog/ 下的文章路径
  if (!path.startsWith('/blog/'))
    return json({ error: 'invalid path' }, 400)

  const kv = resolveKV(env)
  if (!kv)
    return json({ error: 'KV namespace not bound (expect variable name: my_kv)' }, 500)

  const key = toKey(path)
  let current = 0
  try {
    current = Number(await kv.get(key)) || 0
  }
  catch {
    current = 0
  }
  const next = current + 1
  await kv.put(key, String(next))

  return json({ path, count: next })
}
