import { Link } from 'react-router-dom'
import { Heading, Action } from '../components/ui/Actions'
export default function NotFound() {
  return (
    <section className="site-container page-shell">
      <Heading title="Page not found" label="404">
        <Link to="/" className="text-link">
          Go home
        </Link>
      </Heading>
      <Action primary to="/projects/">
        Browse projects
      </Action>
    </section>
  )
}
