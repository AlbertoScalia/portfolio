import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { pages, missing, render, absolute, config } from '../.ssr/render.mjs'
const template = await readFile('.pages-stage/index.html', 'utf8')
function esc(s) {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}
for (const page of [...pages, missing]) {
  const { html, head } = render(page)
  const tags = [
    `<title>${esc(head.title)}</title>`,
    ...head.items.map(([k, v, c]) => `<meta data-portfolio ${k}="${esc(v)}" content="${esc(c)}">`),
  ]
  if (head.canonical) tags.push(`<link data-portfolio rel="canonical" href="${esc(head.canonical)}">`)
  if (head.ld) tags.push(`<script data-portfolio type="application/ld+json">${head.ld}</script>`)
  const output = template
    .replace('<!--portfolio-head-->', () => tags.join('\n'))
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${page.path}">${html}</div>`)
  if (!output.includes('data-path=') || !output.includes('<title>'))
    throw Error('Missing HTML insertion point')
  const folder = '.pages-stage' + page.path
  await mkdir(folder, { recursive: true })
  await writeFile(folder + 'index.html', output)
  if (page.missing) await writeFile('.pages-stage/404.html', output)
}
const publicUrls = pages.map((page) => `  <url><loc>${esc(absolute(page.path))}</loc></url>`)
if (config.origin)
  await writeFile(
    '.pages-stage/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${publicUrls.join('\n')}
</urlset>
`,
  )
const robots =
  'User-agent: *\nAllow: /\n' + (config.indexable ? 'Sitemap: ' + absolute('/sitemap.xml') + '\n' : '')
await writeFile('.pages-stage/robots.txt', robots)
const headers = {
  'Content-Security-Policy':
    "default-src 'none'; script-src 'self'; style-src 'self'; style-src-attr 'none'; img-src 'self'; font-src 'self'; connect-src 'self'" +
    (config.emailjs ? ' https://api.emailjs.com' : '') +
    "; manifest-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'",
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
}
await writeFile('.pages-stage/.nojekyll', '')
await writeFile('.ssr/headers.json', JSON.stringify(headers, null, 2))
console.log('Exported', pages.length, 'pages and 404. Indexable:', config.indexable)
