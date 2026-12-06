import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react';
import useMotionPref from '../hooks/useMotionPref';
import Magnetic from './Magnetic';
import RollText from './RollText';
import LocalTime from './LocalTime';

const INTRO = "I'm Alberto, a visual designer with a background in editorial design. I build identities, magazines, packaging and interfaces that stay consistent from print to screen.";
const PORTRAIT = `${import.meta.env.BASE_URL}assets/images/profile.webp`;
const EASE = [0.16, 1, 0.3, 1];

export default function HeroParallax() {
  const reduce = useMotionPref();
  const ref = useRef(null);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -12]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 100, damping: 24 });
  const y = useSpring(my, { stiffness: 100, damping: 24 });
  useEffect(() => {
    if (reduce) { mx.set(0); my.set(0); }
  }, [reduce, mx, my]);

  const onMove = (event) => {
    if (reduce || event.pointerType !== 'mouse') return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    if (!width || !height) return;
    mx.set(((event.clientX - left) / width - 0.5) * 10);
    my.set(((event.clientY - top) / height - 0.5) * 10);
  };
  const reset = () => { mx.set(0); my.set(0); };
  const rise = (delay = 0) => ({
    initial: reduce ? false : { opacity: 1, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.65, delay: reduce ? 0 : delay, ease: EASE },
  });

  return (
    <section ref={ref} aria-label="Introduction" className="site-container hero-section">
      <motion.div {...rise()} className="hero-kicker type-meta">
        <span>Independent visual designer</span>
        <span className="availability"><span aria-hidden="true" className="availability-dot" />Open to work</span>
      </motion.div>
      <motion.h1 {...rise(0.04)} className="type-hero hero-headline">
        <span>Editorial precision, </span>
        <span>digital performance<span className="hero-period">.</span></span>
      </motion.h1>
      <div className="hero-layout">
        <motion.div {...rise(0.08)} className="hero-identity">
          <div className="hero-portrait-area" onPointerMove={onMove} onPointerLeave={reset} onPointerCancel={reset}>
            <motion.div style={{ y: reduce ? 0 : portraitY }}>
              <motion.div style={{ x: reduce ? 0 : x, y: reduce ? 0 : y }} className="hero-portrait">
                {portraitFailed ? <span className="portrait-fallback" aria-label="Alberto Scalia">AS</span> : <img src={PORTRAIT} alt="Portrait of Alberto Scalia" width="448" height="448" loading="eager" decoding="async" fetchPriority="high" onError={() => setPortraitFailed(true)} className="h-full w-full object-cover object-center" />}
              </motion.div>
            </motion.div>
          </div>
          <div><p className="hero-name">Alberto Scalia</p><p className="type-meta mt-1">Visual designer<br />Print to screen</p></div>
        </motion.div>
        <motion.div {...rise(0.12)} className="hero-intro">
          <p className="reading-copy">{INTRO}</p>
        </motion.div>
        <motion.div {...rise(0.16)} className="hero-actions">
          <Link to="/#work" className="site-action primary-action">
            <RollText>Explore selected work</RollText>
            <Magnetic><span className="action-icon"><ArrowDown size={20} weight="bold" aria-hidden="true" /></span></Magnetic>
          </Link>
          <Link to="/bio" className="site-action hero-secondary"><RollText>More about me</RollText><ArrowUpRight size={17} weight="bold" aria-hidden="true" /></Link>
        </motion.div>
      </div>
      <div className="hero-index type-meta"><span>Portfolio / Selected projects</span><span>Editorial · Brand · UX/UI</span></div>
    </section>
  );
}
