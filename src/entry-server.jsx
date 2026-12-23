import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import config from './utils/site'
import { pages, missing } from './utils/routes'
import { headData, absolute } from './utils/seo'
export { serializeHead } from './utils/seo'
export { prepareStaticPage } from './pages/Home'
export { pages, missing, absolute, config }
export function render(page) {
  const tree = (
    <StaticRouter basename={config.base} location={config.base + page.path.slice(1)}>
      <App />
    </StaticRouter>
  )
  return { html: renderToString(tree), head: headData(page) }
}
