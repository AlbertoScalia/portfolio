// @ts-check
import config, { internal } from '../utils/site'
import { renderHead } from '../utils/seo'
import { lookup } from '../utils/routes'
import HeroParallax from '../components/HeroParallax'
import StudioAbout from '../components/StudioAbout'
import { SelectedWork } from '../components/Work'
import Manifesto from '../components/Manifesto'
import Stats from '../components/Stats'
import ClientsMarquee from '../components/ClientsMarquee'
import { disciplines } from '../data/projects'

const coverOrder = ['editorial', 'brand', 'ui']
const coverItems = [...disciplines].sort(
  (a, b) => coverOrder.indexOf(a.id) - coverOrder.indexOf(b.id),
)

export default function Home() {
  return (
    <>
      <HeroParallax items={coverItems} />
      <SelectedWork />
      <StudioAbout>
        <Manifesto items={coverItems} />
        <Stats />
      </StudioAbout>
      <ClientsMarquee />
    </>
  )
}

/** @typedef {import('../utils/seo').HeadOptions} HeadOptions */
/** @typedef {HeadOptions & { modules?: readonly string[] }} StaticOptions */

/**
 * @param {string} requestPath
 * @param {StaticOptions} options
 */
export function prepareStaticPage(requestPath, options) {
  if (!internal(requestPath)) return undefined
  const path = requestPath.split(/[?#]/, 1)[0].replace(/\/+$/, '') || '/'
  const page = lookup(path)
  if ('missing' in page) return undefined
  const hints = [
    '<link rel="preload" href="' +
      config.base +
      'generated/inter-latin.woff2" as="font" type="font/woff2" crossorigin>',
  ]
  for (const src of new Set(options.modules)) {
    if (!internal(src) || !/^\/[A-Za-z0-9._~\/-]+\.m?js$/.test(src) || src.includes('/../'))
      throw new Error('Invalid module path')
    hints.push('<link rel="modulepreload" href="' + src + '">')
  }
  return {
    path: page.path,
    head: hints.join('\n') + '\n' + renderHead(page, options),
    headers: { 'Cache-Control': 'public, max-age=0, must-revalidate' },
  }
}
