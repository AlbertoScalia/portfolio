import { Component, useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import usePageTitle from './hooks/usePageTitle'
import { lookup } from './utils/routes'
import config from './utils/site'
import Navbar from './components/Navbar'
import { PortfolioMain } from './components/Reveal'
import Home from './pages/Home'
import Work, { ProjectDetail } from './components/Work'
import Bio from './pages/Bio'
import Contact from './pages/Contact'
import Legal from './pages/Legal'
import Footer from './components/Footer'
import NotFound from './pages/NotFound'
function View({ page }) {
  if (page.project) return <ProjectDetail project={page.project} />
  switch (page.path) {
    case '/':
      return <Home />
    case '/projects/':
      return <Work archive />
    case '/bio/':
      return <Bio />
    case '/contact/':
      return <Contact />
    case '/legal/':
      return <Legal />
    default:
      return <NotFound />
  }
}
export class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (
      <main className="site-container page-shell" id="main">
        <h1 className="type-section">This page could not load.</h1>
        <a href={config.base} className="text-link">
          Return home
        </a>
      </main>
    ) : (
      this.props.children
    )
  }
}
export default function App() {
  const location = useLocation()
  const page = lookup(location.pathname)
  const action = useNavigationType()
  const previous = useRef(null)
  usePageTitle(page)
  useEffect(() => {
    const before = previous.current
    previous.current = location
    if (before?.key === location.key) return
    if (
      before &&
      before.pathname === location.pathname &&
      before.hash === location.hash &&
      location.search !== before.search
    )
      return
    const hash = location.hash.slice(1) || location.state?.scrollTo
    if (!before && !hash) return
    if (before && before.pathname !== location.pathname)
      document.getElementById('main')?.setAttribute('data-transition', '')
    const frame = requestAnimationFrame(() => {
      const back = action === 'POP' && before && lookup(before.pathname).project
      const target =
        (back && document.getElementById('card-' + back.slug)) ||
        (hash && document.getElementById(hash)) ||
        document.getElementById('main')
      if (!target) return
      target.focus({ preventScroll: true })
      if (target.id === 'main') window.scrollTo(0, 0)
      else target.scrollIntoView({ block: back ? 'center' : 'start', behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [location, action])
  return (
    <>
      <Navbar page={page} />
      <PortfolioMain>
        <View page={page} />
      </PortfolioMain>
      <Footer />
    </>
  )
}
