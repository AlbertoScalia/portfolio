import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import useMotionPref from '../hooks/useMotionPref';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../utils/cn';
import Cursor from './Cursor';
import RollText from './RollText';

const NAME = 'Alberto Scalia';

export default function Navbar() {
  const { pathname, hash, state } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [inWork, setInWork] = useState(false);
  const reduce = useMotionPref();
  const { scrollYProgress } = useScroll();
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const prevPath = useRef(pathname);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { close(); }, [pathname, hash, close]);

  useEffect(() => {
    if (pathname !== '/') {
      setInWork(false);
      return;
    }
    const section = document.getElementById('work');
    if (!section) return;
    const io = new IntersectionObserver(([entry]) => setInWork(entry.isIntersecting), { rootMargin: '-35% 0px -55% 0px' });
    io.observe(section);
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    if (hash === '#work' || state?.scrollTo) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    const main = document.getElementById('main');
    if (main) {
      main.setAttribute('tabindex', '-1');
      main.focus({ preventScroll: true });
    }
  }, [pathname, hash, state]);

  useEffect(() => {
    if (!isOpen) return;
    const behind = Array.from(document.querySelectorAll('main, footer'));
    const previousInert = behind.map((el) => el.hasAttribute('inert'));
    const previousOverflow = document.body.style.overflow;
    behind.forEach((el) => el.setAttribute('inert', ''));
    document.body.style.overflow = 'hidden';
    headerRef.current?.querySelector('#mobile-menu a')?.focus();

    const focusables = () =>
      Array.from(headerRef.current?.querySelectorAll('a[href], button:not([disabled])') ?? []).filter(
        (el) => el.tabIndex >= 0 && el.getClientRects().length > 0
      );

    const onKey = (e) => {
      if (e.key === 'Escape') {
        close();
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => window.innerWidth >= 768 && close();

    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      behind.forEach((el, i) => {
        if (!previousInert[i]) el.removeAttribute('inert');
      });
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [isOpen, close]);

  const desktopLink = (active) =>
    cn(
      "group relative py-1 font-sans text-[18px] font-medium lowercase text-[color:var(--site-red)] transition-colors duration-200 hover:text-[color:var(--site-red)] after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:bg-[color:var(--site-red)] after:transition-transform after:duration-300 after:content-['']",
      active ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none'
    );
  const mobileLink = (active) =>
    cn('type-section font-semibold text-[color:var(--site-red)] transition-colors', active && 'underline decoration-2 underline-offset-8');
  const numClass = 'type-meta mr-4 align-top';

  const mobileItem = (i) => ({
    initial: reduce ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.35, delay: reduce ? 0 : 0.04 + i * 0.04, ease: [0.16, 1, 0.3, 1] },
  });

  const navItems = [
    { type: 'work', label: 'projects' },
    { type: 'link', to: '/bio', label: 'about' },
    { type: 'link', to: '/contact', label: 'contact' },
  ];

  return (
    <>
      <header ref={headerRef} className="site-nav fixed inset-x-0 top-0 z-[100]">
        <a
          href="#main"
          tabIndex={isOpen ? -1 : undefined}
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-20 focus:bg-[color:var(--site-background)] focus:px-4 focus:py-2 focus:text-[color:var(--site-red)]"
        >
          Skip to content
        </a>

        <div
          aria-hidden="true"
          className={cn(
            'nav-backdrop absolute inset-0', scrolled || isOpen ? 'nav-solid' : ''
          )}
        />

        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className={cn(
            'absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[color:var(--site-red)] transition-opacity duration-300',
            scrolled && !isOpen && !reduce ? 'opacity-100' : 'opacity-0'
          )}
        />

        <nav aria-label="Main" className="site-container relative z-10 nav-inner">
          <div className="desktop-navigation hidden items-center md:flex">
            <Link
              to="/"
              onClick={close}
              aria-label={`${NAME}, home`}
              className="nav-wordmark group relative inline-flex items-center gap-2 font-sans font-bold lowercase"
            >
              {NAME.toLowerCase()}
            </Link>

            <div className="desktop-nav-links">
            {navItems.map((item) =>
              item.type === 'work' ? (
                <Link
                  key={item.label}
                  to="/#work"
                  onClick={close}
                  aria-current={inWork ? 'location' : undefined}
                  className={desktopLink(inWork)}
                >
                  <RollText>{item.label}</RollText>
                </Link>
              ) : (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={pathname === item.to ? 'page' : undefined}
                  className={desktopLink(pathname === item.to)}
                >
                  <RollText>{item.label}</RollText>
                </Link>
              )
            )}
            </div>
          </div>

          <div className="flex items-center justify-between md:hidden">
            <Link
              to="/"
              onClick={close}
              aria-label={`${NAME}, home`}
              className="nav-wordmark group relative inline-flex items-center gap-2 font-sans font-bold lowercase"
            >
              {NAME.toLowerCase()}
            </Link>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setIsOpen((o) => !o)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="flex flex-col gap-1.5 rounded-md p-3"
            >
              <motion.span animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }} transition={{ duration: reduce ? 0 : 0.2 }} className="block h-[2px] w-6 bg-[color:var(--site-red)]" />
              <motion.span animate={{ opacity: isOpen ? 0 : 1 }} transition={{ duration: reduce ? 0 : 0.2 }} className="block h-[2px] w-6 bg-[color:var(--site-red)]" />
              <motion.span animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }} transition={{ duration: reduce ? 0 : 0.2 }} className="block h-[2px] w-6 bg-[color:var(--site-red)]" />
            </button>
          </div>
        </nav>

        <div id="mobile-menu">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.2 }}
              className="mobile-menu fixed inset-0 z-0 overflow-y-auto overscroll-contain bg-[color:var(--site-background)] pt-28 md:hidden"
            >
              <ul className="flex flex-col gap-0 border-t border-[color:rgb(var(--site-red-rgb)/0.2)]">
                {navItems.map((item, i) => (
                  <motion.li key={item.label} {...mobileItem(i)} className="border-b border-[color:rgb(var(--site-red-rgb)/0.2)] py-6">
                    {item.type === 'work' ? (
                      <Link to="/#work" onClick={close} aria-current={inWork ? 'location' : undefined} className={mobileLink(inWork)}>
                        <span aria-hidden="true" className={numClass}>{String(i + 1).padStart(2, '0')}</span>
                        {item.label}
                      </Link>
                    ) : (
                      <Link
                        to={item.to}
                        onClick={close}
                        aria-current={pathname === item.to ? 'page' : undefined}
                        className={mobileLink(pathname === item.to)}
                      >
                        <span aria-hidden="true" className={numClass}>{String(i + 1).padStart(2, '0')}</span>
                        {item.label}
                      </Link>
                    )}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </header>
      <Cursor />
    </>
  );
}