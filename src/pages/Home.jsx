import HeroParallax from '../components/HeroParallax'
import StudioAbout from '../components/StudioAbout'
import Work from '../components/Work'
import Manifesto from '../components/Manifesto'
import Stats from '../components/Stats'
import ClientsMarquee from '../components/ClientsMarquee'
import { disciplines } from '../data/projects'

// The home page follows the print → packaging → screen sequence.
const homeDisciplines = [
  ...disciplines.filter(({ id }) => id !== 'ui'),
  ...disciplines.filter(({ id }) => id === 'ui'),
]

export default function Home() {
  return (
    <>
      <HeroParallax items={homeDisciplines} />
      <StudioAbout />
      <Work />
      <Manifesto items={homeDisciplines} />
      <Stats />
      <ClientsMarquee />
    </>
  )
}
