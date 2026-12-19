import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App, { Boundary } from './App'
import { legacy, lookup } from './utils/routes'
import config from './utils/site'
import './index.css'
const path = location.pathname.slice(config.base.length - 1)
function oldHash(hash) {
  if (!hash.startsWith('#/')) return ''
  const [raw, query = ''] = hash.slice(1).split('?')
  if (raw === '/') return legacy(query) || '/'
  const page = lookup(raw)
  return page.missing ? '/404/' : page.path
}
const redirect = path === '/' && (oldHash(location.hash) || legacy(location.search))
if (redirect)
  history.replaceState(
    null,
    '',
    config.base + redirect.slice(1) + (location.hash.startsWith('#/') ? '' : location.hash),
  )
const root = document.getElementById('root')
const tree = (
  <BrowserRouter basename={config.base}>
    <Boundary>
      <App />
    </Boundary>
  </BrowserRouter>
)
if (!redirect && root.dataset.path === lookup(path).path && root.hasChildNodes()) hydrateRoot(root, tree)
else createRoot(root).render(tree)
