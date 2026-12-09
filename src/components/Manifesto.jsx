import { Link } from 'react-router-dom';
import { ArrowUpRight } from '@phosphor-icons/react';
import Reveal from './Reveal';
import RollText from './RollText';
const DISCIPLINES = [
  ['01', 'Editorial design', 'Grid systems, typography and publications.'],
  ['02', 'Brand & packaging', 'Consistent visual systems across physical and digital touchpoints.'],
  ['03', 'Digital interfaces', 'Clear information architecture, usability and responsive design.'],
];
function DisciplineSign({ number }) {
  return <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" focusable="false" className="folio-discipline-sign" stroke="currentColor" strokeWidth="4">
    {number === '01' ? <><rect x="11" y="13" width="78" height="74" /><path d="M50 13V87M20 25H41M20 36H41M20 47H41M59 60H80M59 71H80" /><rect x="59" y="23" width="21" height="25" fill="currentColor" stroke="none" /></> : number === '02' ? <><path d="M50 8 88 30 88 71 50 93 12 71 12 30Z M12 30 50 51 88 30M50 51V93M31 19 69 41" /></> : <><rect x="9" y="13" width="82" height="74" rx="4"/><path d="M9 29H91M24 13V29M23 45H45V72H23ZM54 45H77M54 55H77M54 65H69" /></>}
  </svg>;
}
export default function Manifesto() {
  return <section className="site-container studio-section folio-expertise" aria-labelledby="approach-title">
    <div className="studio-index type-meta"><span>03</span><span>( Expertise )</span><span>Disciplines</span></div>
    <div className="folio-expertise-heading"><Reveal as="h2" id="approach-title" className="studio-page-title">How I work<span className="hero-period">.</span></Reveal><Reveal as="p" className="folio-approach-copy" delay={.06}>From editorial systems to digital interfaces, I turn dense content into systems people can <span className="studio-marked">scan, trust and act on.</span></Reveal></div>
    <div className="folio-disciplines-grid">{DISCIPLINES.map(([number,title,copy]) => <Reveal as="article" className="folio-discipline-card" key={number}><div className="folio-discipline-top"><span className="type-meta">/{number}</span><DisciplineSign number={number} /></div><h3>{title}</h3><p className="reading-copy">{copy}</p></Reveal>)}</div>
    <Link to="/bio" className="site-action studio-link"><RollText>Experience &amp; expertise</RollText><span className="action-icon"><ArrowUpRight size={20} weight="bold" aria-hidden="true" /></span></Link>
  </section>;
}
