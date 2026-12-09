import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from '@phosphor-icons/react';
import Reveal from './Reveal';
import RollText from './RollText';

export default function StudioAbout() {
  const [failed, setFailed] = useState(false);
  return <section id="about-intro" aria-labelledby="about-intro-title" className="site-container studio-section folio-about">
    <div className="studio-index type-meta"><span>01</span><span>( About )</span><span>Alberto Scalia</span></div>
    <div className="studio-about-grid">
      <Reveal as="h2" id="about-intro-title" className="studio-statement">Design that works <span className="studio-marked">from print to screen.</span></Reveal>
      <Reveal className="studio-portrait-frame" delay={.06}>
        {failed ? <span className="studio-portrait-fallback">AS.</span> : <img src={`${import.meta.env.BASE_URL}assets/images/profile.webp`} alt="Portrait of Alberto Scalia" width="448" height="448" loading="lazy" decoding="async" onError={() => setFailed(true)} />}
        <span className="studio-portrait-tag type-meta">Alberto Scalia / Visual designer</span>
      </Reveal>
      <Reveal className="studio-about-copy" delay={.1}><p className="reading-copy">My background brings together editorial design, visual identity, digital interfaces and structured production workflows.</p><Link to="/bio" className="site-action studio-link"><RollText>More about me</RollText><span className="action-icon"><ArrowUpRight size={20} weight="bold" aria-hidden="true" /></span></Link></Reveal>
    </div>
  </section>;
}
