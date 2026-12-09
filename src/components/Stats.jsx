import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import useMotionPref from '../hooks/useMotionPref';
import Reveal from './Reveal';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from '@phosphor-icons/react';
import RollText from './RollText';

const STATS = [
  { value: 50, suffix: '+', label: 'BOOK PROJECTS DELIVERED' },
  { value: 12, suffix: '+', label: 'PUBLISHERS AND BRANDS' },
];

function CountUp({ to, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useMotionPref();
  const [n, setN] = useState(reduce ? to : 0);

  useEffect(() => {
    if (reduce) {
      setN(to);
      return;
    }
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.15,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {reduce ? to : n}
        <span className="stat-suffix font-semibold text-[color:var(--site-red)]">{suffix}</span>
      </span>
      <span className="sr-only">
        {to}
        {suffix}
      </span>
    </span>
  );
}

export default function Stats() {
  return (
    <section
      aria-labelledby="stats-title"
      className="stats-section folio-experience on-dark relative overflow-hidden"
    >
      <div className="site-container relative">
        <div className="studio-index type-meta"><span>04</span><span>( Experience )</span><span>Numbers</span></div>
        <Reveal as="h2" id="stats-title" className="studio-page-title">
          Experience<br />in numbers<span className="hero-period">.</span>
        </Reveal>

        <ul className="mt-10 grid grid-cols-1 divide-y divide-[color:rgb(var(--site-ink-rgb)/0.3)] border-y border-[color:rgb(var(--site-ink-rgb)/0.3)] md:mt-16 md:grid-cols-2 md:divide-x md:divide-y-0">
          {STATS.map(({ value, suffix, label }, i) => (
            <Reveal
              as="li"
              key={label}
              delay={i * 0.12}
              className="flex flex-col justify-between py-8 md:px-10 md:py-10 first:md:pl-0 last:md:pr-0"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="type-stat">
                  <CountUp to={value} suffix={suffix} />
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 border-t border-[color:rgb(var(--site-ink-rgb)/0.15)] pt-4">
                <p className="type-meta">
                  {label}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
        <div className="folio-career"><div className="folio-career-heading"><h3 className="type-section">Selected experience</h3><Link to="/bio" className="site-action studio-link"><RollText>Full CV</RollText><span className="action-icon"><ArrowUpRight size={19} weight="bold" aria-hidden="true" /></span></Link></div>
          {[
            ['Jun. 2026 – Present','Gyada Cosmetics S.r.l.','Visual & Brand Designer (Freelance)'],
            ['Feb. 2025 – Present','Forward magazine','Visual & Editorial Designer (Freelance)'],
            ['May 2022 – May 2026','lay0ut magazine','Visual & Editorial Designer (Freelance)'],
          ].map(([date,company,role]) => <Reveal as="article" key={company} className="folio-career-row"><p className="type-meta">{date}</p><h4>{company}</h4><p>{role}</p></Reveal>)}
        </div>
      </div>
    </section>
  );
}