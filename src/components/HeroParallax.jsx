import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react';
import useMotionPref from '../hooks/useMotionPref';
import RollText from './RollText';

// A custom editorial sign: the four diagonals suggest a registration mark.
export default function HeroParallax() {
  const reduce = useMotionPref();
  const rise = (delay) => ({ initial: reduce ? false : { y: '100%' }, animate: { y: 0 }, transition: { duration: reduce ? 0 : .8, delay: reduce ? 0 : delay, ease: [0.16, 1, 0.3, 1] } });
  return (
    <section className="site-container folio-hero" aria-labelledby="hero-title">
      <div className="folio-hero-top type-meta"><span>Independent visual designer</span><span className="folio-hero-edition">Portfolio / Print to screen</span><span className="availability"><span className="availability-dot" aria-hidden="true" />Open to work</span></div>
      <div className="folio-hero-composition">
        <h1 id="hero-title" className="folio-title"><span className="folio-title-mask"><motion.span {...rise(.04)}>Visual</motion.span></span><span className="folio-title-mask"><motion.span {...rise(.11)}>Designer<span className="hero-period">.</span></motion.span></span></h1>
        <div className="folio-hero-side"><motion.svg aria-hidden="true" focusable="false" viewBox="0 0 160 160" className="folio-sign" initial={reduce ? false : {rotate:-35,opacity:0}} animate={{rotate:0,opacity:1}} transition={{duration:reduce?0:.85,ease:[.16,1,.3,1]}}><path d="M80 5V155M5 80H155M27 27L133 133M133 27L27 133" stroke="currentColor" strokeWidth="22" fill="none" /></motion.svg><div className="folio-disciplines type-meta"><span>(01) Editorial design</span><span>(02) Brand &amp; packaging</span><span>(03) Digital interfaces</span></div></div>
      </div>
      <div className="folio-hero-bottom"><p className="folio-payoff">Editorial precision,<br />digital performance.</p><p className="folio-hero-intro">I'm Alberto, a visual designer with a background in editorial design. I build identities, magazines, packaging and interfaces that stay consistent from print to screen.</p><div className="folio-hero-actions"><Link to="/#work" className="site-action primary-action"><RollText>Explore my work</RollText><span className="action-icon"><ArrowDown size={20} weight="bold" aria-hidden="true" /></span></Link><Link to="/bio" className="site-action folio-secondary"><RollText>About me</RollText><ArrowUpRight size={17} weight="bold" aria-hidden="true" /></Link></div></div>
    </section>
  );
}
