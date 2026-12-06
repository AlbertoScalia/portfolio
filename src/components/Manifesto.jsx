import { Link } from 'react-router-dom';
import { ArrowUpRight } from '@phosphor-icons/react';
import Reveal from './Reveal';
import RollText from './RollText';

const DISCIPLINES = [
  ['01', 'Editorial', 'Grid systems, typography and publications.'],
  ['02', 'Brand & packaging', 'Consistent visual systems across physical and digital touchpoints.'],
  ['03', 'Digital interfaces', 'Clear information architecture, usability and responsive design.'],
];

export default function Manifesto() {
  return (
    <section aria-labelledby="approach-title" className="site-container manifesto-section">
      <header className="section-header manifesto-header">
        <Reveal className="md:col-span-3"><p className="type-meta section-index">02 / Approach</p><h2 id="approach-title" className="type-section mt-4">How I work</h2></Reveal>
        <Reveal as="p" className="type-manifesto md:col-span-9" delay={0.05}>From editorial systems to digital interfaces, I turn dense content into systems people can <span className="manifesto-emphasis">scan, trust and act on.</span></Reveal>
      </header>
      <div className="approach-grid">
        {DISCIPLINES.map(([number, title, copy]) => (
          <Reveal as="article" className="approach-item" key={number}>
            <p className="type-meta">/{number}</p>
            <h3 className="type-project mt-4">{title}</h3>
            <p className="reading-copy mt-2">{copy}</p>
          </Reveal>
        ))}
      </div>
      <Link to="/bio" className="site-action mt-8"><RollText>Experience &amp; expertise</RollText><span className="action-icon"><ArrowUpRight size={20} weight="bold" aria-hidden="true" /></span></Link>
    </section>
  );
}
