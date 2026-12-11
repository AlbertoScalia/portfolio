import { useState } from 'react';
import useMotionPref from '../hooks/useMotionPref';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Pause, Play } from '@phosphor-icons/react';
import Reveal from './Reveal';
import Magnetic from './Magnetic';
import RollText from './RollText';

const AVAILABILITY = 'OPEN TO UX/UI & VISUAL DESIGN ROLES — AVAILABLE IMMEDIATELY';

const logo = (n) => `${import.meta.env.BASE_URL}assets/images/Logo${n}.webp`;

const clients = [
  { name: 'Apogeo Editore', logo: logo(1) },
  { name: 'LetteraVentidue', logo: logo(2) },
  { name: 'Ricca Editore', logo: logo(3) },
  { name: 'Il Pensiero Scientifico', logo: logo(4) },
  { name: 'Flaco Edizioni', logo: logo(5) },
  { name: 'Editori Riuniti', logo: logo(6) },
  { name: 'Scuola del Libro', logo: logo(7) },
  { name: 'Conservatorio Vicenza', logo: logo(8) },
  { name: 'Life Electronics', logo: logo(9) },
  { name: 'Compagnia Aliberti', logo: logo(10) },
  { name: 'lay0ut magazine', logo: logo(12) },
  { name: 'Gyada Cosmetics S.r.l.', logo: logo(13) },
];

function Logo({ client, labelled }) {
  // Una sola maschera: il colore cambia con una transizione di background (la metà dei livelli da disegnare)
  return (
    <div className="group relative flex h-12 w-32 shrink-0 items-center justify-center md:w-40">
      {/* Nome del cliente per gli screen reader: i loghi sono solo maschere decorative */}
      {labelled && <span className="sr-only">{client.name}</span>}
      <div
        aria-hidden="true"
        className="logo-mask absolute inset-0 bg-[color:rgb(var(--site-ink-rgb)/0.8)] transition-colors duration-300 group-hover:bg-[color:var(--site-ink)]"
        style={{
          maskImage: `url(${client.logo})`,
          WebkitMaskImage: `url(${client.logo})`,
          maskSize: 'contain',
          WebkitMaskSize: 'contain',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskPosition: 'center',
          WebkitMaskPosition: 'center',
        }}
      />
    </div>
  );
}

export default function ClientsMarquee() {
  const [paused, setPaused] = useState(false);
  const reduce = useMotionPref();
  const group = 'flex shrink-0 items-center gap-16 pr-16 md:gap-32 md:pr-32';

  return (
    <>
    <section className="clients-section overflow-hidden">
      <div className="site-container">
        <div className="studio-index type-meta">
          <span>05</span>
          <span>( Collaborations )</span>
          <span>Clients</span>
        </div>
      </div>

      <header className="site-container section-header mb-10 md:mb-14">
        <Reveal className="md:col-span-7"><h2 className="type-display">Selected collaborators<span className="hero-period">.</span></h2></Reveal>
        <Reveal as="p" delay={0.1} className="reading-copy md:col-span-4 md:col-start-9">
          A selection of {clients.length} publishers, brands and organisations I have worked with.
        </Reveal>
      </header>

      {/* Loghi: ai lati due veli beige sfumati (più leggeri di una maschera sul contenitore animato) */}
      <div className="relative">
        {/* Con "riduci movimento" i loghi passano a una griglia statica */}
        <div
          role="region"
          aria-label="Clients and publishers"
          className={`border-y border-[color:rgb(var(--site-ink-rgb)/0.2)] py-9 ${reduce ? 'overflow-visible' : 'overflow-x-hidden'}`}
        >
          <div className={reduce ? 'site-container' : 'marquee-track flex w-max will-change-transform'} data-paused={paused}>
            <ul className={reduce ? 'static-logos' : group}>
              {clients.map((c) => (
                <li key={c.name}><Logo client={c} labelled /></li>
              ))}
            </ul>
            {!reduce && (
              <ul className={group} aria-hidden="true">
                {clients.map((c) => (
                  <li key={c.name}><Logo client={c} /></li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div aria-hidden="true" hidden={reduce} className="pointer-events-none absolute inset-y-0 left-0 w-[10%] bg-gradient-to-r from-[color:var(--site-background)] to-transparent" />
        <div aria-hidden="true" hidden={reduce} className="pointer-events-none absolute inset-y-0 right-0 w-[10%] bg-gradient-to-l from-[color:var(--site-background)] to-transparent" />
      </div>
      <div className={`site-container mt-4 justify-end ${reduce ? 'hidden' : 'flex'}`}>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm text-[color:var(--site-ink)] transition-colors hover:underline"
        >
          {paused ? <Play size={16} weight="fill" aria-hidden="true" /> : <Pause size={16} weight="fill" aria-hidden="true" />}
          {paused ? 'Play logos' : 'Pause logos'}
        </button>
      </div>

    </section>

    {/* Orange is an accent: an inset contact panel rather than a full-width colour field. */}
    <section aria-labelledby="cta-title" className="cta-section">
      <div className="site-container">
      <div className="cta-panel on-accent relative overflow-hidden studio-cta">
        <div aria-hidden="true" className="cta-graphic pointer-events-none">
          <svg viewBox="0 0 100 100" fill="none" focusable="false"><path d="M15 85L85 15M15 15H85V85" stroke="currentColor" strokeWidth="9" /></svg>
        </div>
        <div className="relative cta-content">
        <p className="type-meta section-index">06 / Contact</p>
        <Reveal as="h2" id="cta-title" className="type-display cta-title">
          Have something in mind?
        </Reveal>

        <Reveal delay={0.1}>
          <p className="type-meta mt-8 flex items-center gap-3">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[color:var(--site-black)]" />
            {AVAILABILITY}
          </p>
          <p className="reading-copy mt-5">
            Have a project in mind, or a role where visual design and strategy meet? I’d like to hear from you.
          </p>
          <Link to="/contact" className="site-action primary-action mt-8">
            <RollText>Get in touch</RollText>
            <Magnetic>
              <span className="action-icon">
                <ArrowUpRight size={24} weight="bold" aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </Magnetic>
          </Link>
        </Reveal>
        </div>
      </div>
      </div>
    </section>
    </>
  );
}