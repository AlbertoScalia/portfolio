import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import { config } from '../.ssr/render.mjs'
const headers = JSON.parse(await readFile('.ssr/headers.json'))
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml',
  '.pdf': 'application/pdf',
}
export async function server() {
  const app = createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://127.0.0.1')
      if (!url.pathname.startsWith(config.base)) throw Error()
      const path = url.pathname.slice(config.base.length)
      if (!/^[a-zA-Z0-9._/-]*$/.test(path) || path.includes('..')) throw Error()
      const file = path + (url.pathname.endsWith('/') ? 'index.html' : '')
      const data = await readFile('docs/' + file)
      res
        .writeHead(200, {
          ...headers,
          'Cache-Control': /-[\w-]{8}\.(js|css)$/.test(file)
            ? 'public, max-age=31536000, immutable'
            : 'public, max-age=0, must-revalidate',
          'Content-Type': types[extname(file)] || 'application/octet-stream',
        })
        .end(data)
    } catch {
      res
        .writeHead(404, { ...headers, 'Content-Type': types['.html'] })
        .end(await readFile('docs/404.html'))
    }
  })
  await new Promise((resolve) => app.listen(0, '127.0.0.1', resolve))
  return { app, base: 'http://127.0.0.1:' + app.address().port + config.base }
}
