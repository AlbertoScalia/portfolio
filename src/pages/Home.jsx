import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import HeroParallax from '../components/HeroParallax';
import Tape from '../components/Tape';
import Manifesto from '../components/Manifesto';
import Work from '../components/Work';
import Stats from '../components/Stats';
import ClientsMarquee from '../components/ClientsMarquee';
import usePageTitle from '../hooks/usePageTitle';

export default function Home() {
  usePageTitle(
    'Alberto Scalia — Visual Designer',
    'Alberto Scalia is a visual designer. Editorial design, brand identities, packaging and interfaces that stay consistent from print to screen.'
  );
  const { state, pathname, hash, key } = useLocation();
  const navigate = useNavigate();

  // Gestisce sia i link #work sia il precedente stato di navigazione.
  useEffect(() => {
    const targetId = hash === '#work' ? 'work' : state?.scrollTo;
    if (!targetId) return;

    const raf = requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (!target) return;

      const reduce = document.documentElement.classList.contains('no-motion') ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });

      if (state?.scrollTo && hash !== '#work') {
        navigate(pathname, { replace: true, state: null });
      }
    });

    return () => cancelAnimationFrame(raf);
  }, [hash, key, state, pathname, navigate]);

  return (
    <main id="main">
      <HeroParallax />
      <Work />
      <Tape />
      <Manifesto />
      <Stats />
      <ClientsMarquee />
    </main>
  );
}
