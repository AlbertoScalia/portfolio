import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import useMotionPref from '../hooks/useMotionPref';
import Reveal from './Reveal';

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
        <span className="font-semibold text-[color:var(--site-background)]">{suffix}</span>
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
      className="on-brand stats-section relative overflow-hidden bg-[color:var(--site-red)] text-[color:var(--site-background)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[12%] top-1/2 aspect-square w-[44%] -translate-y-1/2 rounded-full border border-[color:rgb(var(--site-background-rgb)/0.15)]"
      />

      <div className="site-container relative">
        <p className="type-meta section-index mb-4">03 / Experience</p>
        <Reveal as="h2" id="stats-title" className="type-display max-w-4xl">
          Experience in numbers
        </Reveal>

        <ul className="mt-10 grid grid-cols-1 divide-y divide-[color:rgb(var(--site-background-rgb)/0.3)] border-y border-[color:rgb(var(--site-background-rgb)/0.3)] md:mt-16 md:grid-cols-2 md:divide-x md:divide-y-0">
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

              <div className="mt-8 flex items-center justify-between gap-4 border-t border-[color:rgb(var(--site-background-rgb)/0.15)] pt-4">
                <p className="type-meta">
                  {label}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}