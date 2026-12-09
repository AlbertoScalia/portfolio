import useMotionPref, { setMotionOff, useMotionOff } from '../hooks/useMotionPref';
import { Link } from 'react-router-dom';
import { ArrowUp, BehanceLogo, GithubLogo, LinkedinLogo } from '@phosphor-icons/react';
import Magnetic from './Magnetic';
import RollText from './RollText';
import { EMAIL, SOCIALS } from '../utils/site';

const NAME = 'Alberto Scalia';
const ROLE = 'Visual Designer';
const VAT = '06122990879';
const SOCIAL_ICONS = { LinkedIn: LinkedinLogo, Behance: BehanceLogo, GitHub: GithubLogo };
const LINKS = [['/', 'home'], ['/?view=projects', 'projects'], ['/bio', 'about'], ['/contact', 'contact']];

export default function Footer() {
  const reduce = useMotionPref();
  const motionOff = useMotionOff();
  const toTop = () => {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    const main = document.getElementById('main');
    if (main) {
      main.setAttribute('tabindex', '-1');
      main.focus({ preventScroll: true });
    }
  };

  return (
    <footer className="site-footer on-dark">
      <div className="site-container">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <p className="nav-wordmark inline-flex items-center font-sans font-bold lowercase" aria-hidden="true">
              {NAME.toLowerCase()}<span className="wordmark-mark">.</span>
            </p>
            <p className="mt-3 text-base font-medium">{ROLE}</p>
            {EMAIL && <a href={`mailto:${EMAIL}`} className="mt-5 inline-block max-w-full break-all underline underline-offset-4">{EMAIL}</a>}
          </div>
          <nav aria-labelledby="footer-index" className="md:col-span-3">
            <h2 id="footer-index" className="type-meta mb-5 border-b border-[color:rgb(var(--site-background-rgb)/0.2)] pb-3">Index</h2>
            <ul className="flex flex-col gap-3 text-base">
              {LINKS.map(([to, label]) => <li key={to}><Link to={to} className="group font-medium"><RollText>{label}</RollText></Link></li>)}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <h2 id="footer-social" className="type-meta mb-5 border-b border-[color:rgb(var(--site-background-rgb)/0.2)] pb-3">Elsewhere</h2>
            <ul aria-labelledby="footer-social" className="flex flex-col gap-3 text-base">
              {SOCIALS.map(({ name, href }) => {
                const Icon = SOCIAL_ICONS[name];
                return <li key={name}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} (opens in a new tab)`} className="site-action footer-social-link">
                  <span className="action-icon">{Icon && <Icon size={16} weight="bold" aria-hidden="true" />}</span>
                  <RollText>{name.toLowerCase()}</RollText>
                </a></li>;
              })}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-8 border-t border-[color:rgb(var(--site-background-rgb)/0.2)] pt-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <p className="text-sm">&copy; {new Date().getFullYear()} {NAME}. P.IVA {VAT}. All rights reserved.</p>
            <p className="type-meta footer-credit">Set in Inter. Built with React, Tailwind CSS and Framer Motion.</p>
            <button type="button" aria-pressed={motionOff} onClick={() => setMotionOff(!motionOff)} className="motion-toggle">
              <span aria-hidden="true" className={`motion-switch ${motionOff ? 'is-on' : ''}`}><span /></span>
              Reduce motion
            </button>
          </div>
          <Magnetic><button type="button" onClick={toTop} className="site-action" aria-label="Back to top"><span className="type-meta">Back to top</span><span className="action-icon"><ArrowUp size={18} weight="bold" aria-hidden="true" /></span></button></Magnetic>
        </div>
      </div>
    </footer>
  );
}