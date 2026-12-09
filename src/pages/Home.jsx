import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroParallax from '../components/HeroParallax';
import StudioAbout from '../components/StudioAbout';
import Work, { ProjectDetail, findProject } from '../components/Work';
import Manifesto from '../components/Manifesto';
import Stats from '../components/Stats';
import ClientsMarquee from '../components/ClientsMarquee';
import usePageTitle from '../hooks/usePageTitle';

export default function Home() {
  const { search, hash, key, state } = useLocation();
  const params = new URLSearchParams(search);
  const archive = params.get('view') === 'projects';
  const project = archive ? findProject(params.get('project')) : undefined;
  const title = project ? `${project.title} — Alberto Scalia` : archive ? 'Projects — Alberto Scalia' : 'Alberto Scalia — Visual Designer';
  usePageTitle(title, project?.subtitle || 'Alberto Scalia is a visual designer. Editorial design, brand identities, packaging and interfaces that stay consistent from print to screen.');
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const targetId = !archive && (hash === '#work' ? 'work' : state?.scrollTo);
      const target = targetId ? document.getElementById(targetId) : document.getElementById('main');
      if (!target) return;
      if (targetId || archive) { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
      if (targetId) { const reduce = document.documentElement.classList.contains('no-motion') || window.matchMedia('(prefers-reduced-motion: reduce)').matches; target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }
      else window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    });
    return () => cancelAnimationFrame(raf);
  }, [key, hash, search, archive, state]);
  return <main id="main">{archive ? (project ? <ProjectDetail key={project.title} project={project} /> : <Work key="archive" archive />) : <><HeroParallax /><StudioAbout /><Work key="selected" /><Manifesto /><Stats /><ClientsMarquee /></>}</main>;
}
