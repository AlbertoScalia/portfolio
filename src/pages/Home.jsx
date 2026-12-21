// @ts-check
import {
  homeMeta,
  bioMeta,
  contactMeta,
  archiveMeta,
  projectMeta,
  renderHead,
  usePageHead,
  internal,
} from '../components/Navbar'
import { PageBoundary } from '../components/Reveal'
import HeroParallax from '../components/HeroParallax'
import StudioAbout from '../components/StudioAbout'
import { SelectedWork } from '../components/Work'
import Manifesto from '../components/Manifesto'
import Stats from '../components/Stats'
import ClientsMarquee from '../components/ClientsMarquee'
import { disciplines, projects, projectURL } from '../data/projects'

// Keep the catalogue order within print and brand work, followed by interfaces.
const homeDisciplines = [
  ...disciplines.filter(({ id }) => id !== 'ui'),
  ...disciplines.filter(({ id }) => id === 'ui'),
]

function Content() {
  usePageHead(homeMeta)
  return (
    <>
      <HeroParallax items={homeDisciplines} />
      <SelectedWork />
      <StudioAbout>
        <Manifesto items={homeDisciplines} />
      </StudioAbout>
      <Stats />
      <ClientsMarquee />
    </>
  )
}

export default function Home() {
  return (
    <PageBoundary>
      <Content />
    </PageBoundary>
  )
}

// Optional SSR / static build hook. The route index is created on first use.

/** @typedef {import('../components/Navbar').HeadOptions} HeadOptions */

/** @typedef {import('../components/Navbar').PageMeta} PageMeta */

/** @param {string} path */
const normal = (path) => path.replace(/\/+$/, '') || '/'
function createPageIndex() {
  const entries = projects.map((p) => projectMeta(p, projectURL(p)))
  const index = archiveMeta(projects.map((p) => ({ name: p.title, path: projectURL(p) })))
  /** @type {Map<string, PageMeta>} */
  const table = new Map()
  for (const page of [homeMeta, bioMeta, contactMeta, index, ...entries]) {
    const path = normal(page.path)
    if (!internal(page.path) || /[?#]/.test(page.path) || table.has(path))
      throw new Error('Invalid or duplicate portfolio path: ' + page.path)
    table.set(path, page)
  }
  return table
}
/** @type {ReturnType<typeof createPageIndex> | undefined} */
let pageIndex
/** @typedef {HeadOptions & { modules?: readonly string[] }} StaticOptions */

/**
 * @param {string} requestPath
 * @param {StaticOptions} options
 */
export function prepareStaticPage(requestPath, options) {
  if (!internal(requestPath)) return undefined
  const path = normal(requestPath.split(/[?#]/, 1)[0] ?? '/')
  pageIndex ??= createPageIndex()
  const page = pageIndex.get(path)
  if (!page) return undefined
  const hints = [
    '<link rel="preload" href="/generated/inter-latin.woff2" as="font" type="font/woff2" crossorigin>',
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
