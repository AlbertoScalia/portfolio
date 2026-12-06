import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import useMotionPref from '../hooks/useMotionPref';
import { ArrowDown, Minus, Plus } from '@phosphor-icons/react';
import Reveal from '../components/Reveal';
import Magnetic from '../components/Magnetic';
import RollText from '../components/RollText';
import { CV_FILE, CV_URL } from '../utils/site';
import { profilePageLd } from '../utils/seo';
import usePageTitle from '../hooks/usePageTitle';

const A = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="underline decoration-[color:var(--site-red)] underline-offset-4 transition-colors hover:text-[color:var(--site-red)]">
    {children}
  </a>
);

// Competenze, nell'ordine e con le voci del CV
const skillCategories = [
  {
    title: 'UI & Digital Design',
    groups: [
      { label: 'Expertise', items: ['UI Design', 'Design Systems', 'Information Architecture', 'User Flows', 'Wireframing', 'High-Fidelity Prototyping', 'Usability Testing', 'Responsive Web Design', 'HTML/CSS'] },
    ],
  },
  {
    title: 'Visual, Brand & Editorial Design',
    groups: [
      { label: 'Expertise', items: ['Visual Identity', 'Brand Strategy', 'Packaging Design', 'Art Direction', 'Editorial Design', 'Book Design', 'Layout Design', 'Typography', 'Grid Systems', 'Pre-Press', 'Print Production'] },
    ],
  },
  {
    title: 'Design & Enterprise Tools',
    groups: [
      { label: 'Tools', items: ['Figma', 'Adobe InDesign', 'Illustrator', 'Photoshop', 'Affinity Suite', 'Miro', 'Uizard', 'SAP Business One', 'EKR KIT'] },
    ],
  },
  {
    title: 'AI & Automation',
    groups: [
      { label: 'Workflows', items: ['AI-Assisted Design Workflows', 'Prompt Engineering', 'AI Agents', 'n8n'] },
      { label: 'Platforms', items: ['Lovable', 'Claude', 'ChatGPT', 'Gemini', 'Perplexity'] },
    ],
  },
  {
    title: 'Languages',
    groups: [
      { label: 'Italian', items: ['Native'] },
      {
        label: 'English',
        items: [
          'C2 – EF SET English Certificate (73/100)'
        ],
      },
    ],
  },
];

// Esperienze e formazione: testi identici al CV
const experiences = [
  {
    date: 'Jun. 2026 – Present',
    title: 'Visual & Brand Designer (Freelance)',
    sub: <A href="https://gyadacosmetics.com/">Gyada Cosmetics S.r.l.</A>,
    place: 'Catania, Italy',
    points: [
      ['Action', 'Design packaging and visual communication across multiple cosmetic product lines, from structural layouts and mockups to print-ready artwork.'],
      ['Result', 'Define brand consistency guidelines for new product launches and streamline pre-press production workflows.'],
    ],
  },
  {
    date: 'Feb. 2025 – Present',
    title: 'Visual & Editorial Designer (Freelance)',
    sub: <A href="https://forward.recentiprogressi.it/it/">Forward magazine (Il Pensiero Scientifico Editore)</A>,
    place: 'Rome, Italy',
    points: [
      ['Action', 'Lead editorial layout systems and cross-media visual identity for print and digital editions, aligning visual direction with editorial strategy.'],
      ['Result', 'Rebuild production workflows to shorten approval cycles and keep a consistent visual system across all issues.'],
    ],
  },
  {
    date: 'May 2022 – May 2026',
    title: 'Visual & Editorial Designer (Freelance)',
    sub: <A href="https://www.layoutmagazine.it/">lay0ut magazine</A>,
    place: 'Milan, Italy',
    points: [
      ['Action', 'Designed editorial layouts, modular grid systems, and typographic hierarchies for print and digital publications.'],
      ['Result', 'Kept visual consistency and readability across issues and met every publishing deadline.'],
    ],
  },
  {
    date: 'Jun. 2025 – Jan. 2026',
    title: 'Visual & Brand Designer',
    sub: <A href="https://www.life-electronics.com/it">Life Electronics S.p.A.</A>,
    place: 'Riposto (CT), Italy',
    points: [
      ['Action', 'Designed retail packaging and website/digital updates for electronic product lines.'],
      ['Result', 'Synchronized technical product data through EKR KIT and SAP Business One, reducing manual data entry and speeding up time-to-market.'],
    ],
  },
  {
    date: 'Jul. 2021 – Jan. 2026',
    title: 'Visual & Book Designer (Freelance)',
    sub: (
      <>
        Independent clients: Flaco Edizioni Group, <A href="https://editoririuniti.it">Editori Riuniti</A>, <A href="https://riccaeditore.it">Ricca Editore</A>, and other publishers
      </>
    ),
    place: 'Italy',
    points: [
      ['Action', 'Developed visual identity, editorial systems, and typesetting for 12+ independent publishers and academic institutions.'],
      ['Result', 'Delivered 50+ editorial and brand projects, all print-ready on schedule.'],
    ],
  },
  {
    date: 'Nov. 2021 – Jan. 2023',
    title: 'Graphic Design Intern',
    sub: <A href="https://letteraventidue.com/it/">LetteraVentidue Edizioni</A>,
    place: 'Syracuse, Italy',
    points: [
      ['Action', 'Worked on book architecture, grid systems, and layout for international architecture monographs, including works by Umberto Riva and Giorgio Grassi.'],
      ['Result', 'Supported production from first layout draft to final print-ready files.'],
    ],
  },
];

const education = [
  {
    date: 'Oct. 2025 – Apr. 2026',
    title: 'Master in Growth Marketing & AI Agents',
    sub: (
      <>
        <A href="https://www.start2impact.it">start2impact</A> /{' '}
        <A href="https://www.unimarconi.it/growth-marketing-e-agenti-ai">Unimarconi</A>
      </>
    ),
    place: 'Rome, Italy',
    points: [
      ['Competencies', 'UX/UI Discovery, Wireframing, User Testing, SEO Audit, Funnel Marketing, Meta/Google Ads, GA4, SQL, Looker Studio, AI Agent Design.'],
    ],
  },
  {
    date: 'Sep. – Oct. 2024',
    title: 'UX Design Course',
    sub: <A href="https://corsoux.it">CorsoUx.it</A>,
    points: [
      ['Competencies', 'Information Architecture, Wireframing, Interactive Prototyping.'],
    ],
  },
  {
    date: 'Feb. – Sep. 2023',
    title: 'Master Full Stack Web Developer',
    sub: <A href="https://boolean.careers">Boolean</A>,
    place: 'Milan, Italy',
    points: [['Competencies', 'HTML/CSS, JavaScript, Responsive Web Design, CMS Integration.']],
  },
  {
    date: 'Mar. – Jul. 2021',
    title: 'Master in Editorial Publishing (Il lavoro editoriale)',
    sub: <A href="https://www.scuoladellibro.it">Scuola del Libro</A>,
    place: 'Rome, Italy',
    points: [['Competencies', 'Editorial Project Management, Editing, Proofreading, Publishing Supply Chain, Rights & Copyright.']],
  },
  {
    date: 'Sep. 2017 – Sep. 2020',
    title: 'Bachelor’s Degree in Visual Communication Design',
    sub: (
      <>
        <A href="https://www.abacatania.it">Academy of Fine Arts of Catania</A> | 110/110 cum laude
      </>
    ),
    place: 'Catania, Italy',
    points: [['Competencies', 'Editorial Design, Typography, Brand Identity, Web Design, Print Production, Design Theory.']],
  },
];

// Elenco puntato di una voce: etichetta in evidenza e cerchietto come segno
function Points({ points }) {
  return (
    <ul className="reading-copy space-y-2 pt-3">
      {points.map(([label, text]) => (
        <li key={label} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--site-red)]" />
          <span>
            <span className="font-medium text-[color:var(--site-red)]">{label}:</span> {text}
          </span>
        </li>
      ))}
    </ul>
  );
}

// Il contenitore con l'id c'è sempre, così aria-controls punta a un elemento esistente anche a pannello chiuso
function Panel({ id, isOpen, children }) {
  const reduce = useMotionPref();
  return (
    <div id={id} aria-hidden={!isOpen}>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Segno più/meno dentro un cerchio: stesso linguaggio dei pulsanti della hero
const Toggle = ({ isOpen }) => (
  <span className="accordion-icon mt-1">
    {isOpen ? <Minus size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
  </span>
);

function Accordion({ items, id }) {
  const [open, setOpen] = useState(() => new Set([0]));
  const toggle = (i) => setOpen(previous => { const next = new Set(previous); if (next.has(i)) next.delete(i); else next.add(i); return next; });

  return (
    <div>
    <div className="accordion-tools"><button type="button" className="text-action" onClick={() => setOpen(open.size === items.length ? new Set() : new Set(items.map((_, i) => i)))}>{open.size === items.length ? 'Collapse all' : 'Expand all'}</button></div>
    <ul className="border-t border-[color:rgb(var(--site-red-rgb)/0.15)] text-[color:var(--site-red)]">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        return (
          <li key={item.title + item.date} className="relative grid grid-cols-1 border-b border-[color:rgb(var(--site-red-rgb)/0.15)] py-6 sm:grid-cols-12 sm:gap-x-4">
            {/* Linea del tempo: tratti che collegano il cerchietto alla voce precedente e a quella successiva */}
            {i > 0 && <span aria-hidden="true" className="absolute left-[4px] top-0 h-[29px] w-px bg-[color:rgb(var(--site-red-rgb)/0.25)] sm:h-[37px]" />}
            {i < items.length - 1 && <span aria-hidden="true" className="absolute -bottom-px left-[4px] top-[39px] w-px bg-[color:rgb(var(--site-red-rgb)/0.25)] sm:top-[47px]" />}
            <p className="type-meta mb-2 flex items-center gap-3 self-start tabular-nums sm:col-span-4 sm:mb-0 sm:pt-2">
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 shrink-0 rounded-full border-2 transition-colors duration-300 ${isOpen ? 'border-[color:var(--site-red)] bg-[color:var(--site-red)]' : 'border-[color:rgb(var(--site-red-rgb)/0.6)]'}`}
              />
              {item.date}
            </p>
            <div className="sm:col-span-8">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${id}-${i}`}
                  onClick={() => toggle(i)}
                  className="group flex w-full items-start justify-between gap-4 text-left"
                >
                  <span className="type-project">{item.title}</span>
                  <Toggle isOpen={isOpen} />
                </button>
              </h3>
              <p className="mt-2 text-base">{item.sub}</p>
              {item.place && <p className="mt-1 text-sm">{item.place}</p>}
              <Panel id={`${id}-${i}`} isOpen={isOpen}>
                <Points points={item.points} />
              </Panel>
            </div>
          </li>
        );
      })}
    </ul>
    </div>
  );
}

function SkillsAccordion({ categories, id }) {
  const [open, setOpen] = useState(() => new Set([0]));
  const toggle = (i) => setOpen(previous => { const next = new Set(previous); if (next.has(i)) next.delete(i); else next.add(i); return next; });

  return (
    <div>
    <div className="accordion-tools"><button type="button" className="text-action" onClick={() => setOpen(open.size === categories.length ? new Set() : new Set(categories.map((_, i) => i)))}>{open.size === categories.length ? 'Collapse all' : 'Expand all'}</button></div>
    <ul className="border-t border-[color:rgb(var(--site-red-rgb)/0.15)] text-[color:var(--site-red)]">
      {categories.map((cat, i) => {
        const isOpen = open.has(i);
        return (
          <li key={cat.title} className="border-b border-[color:rgb(var(--site-red-rgb)/0.15)] py-5">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => toggle(i)}
                className="group flex w-full items-start justify-between gap-4 text-left"
              >
                <span className="type-project">{cat.title}</span>
                <Toggle isOpen={isOpen} />
              </button>
            </h3>
            <Panel id={`${id}-${i}`} isOpen={isOpen}>
              <div className="space-y-5 pt-4">
                {cat.groups.map((group) => (
                  <div key={group.label}>
                    <p className="type-meta mb-3">{group.label}</p>
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((s) => (
                        <li key={s} className="skill-tag">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Panel>
          </li>
        );
      })}
    </ul>
    </div>
  );
}

export default function Bio() {
  usePageTitle('About — Alberto Scalia', 'Experience, education and skills of Alberto Scalia: editorial design for publishers, brand identity, packaging, UI design and AI-assisted workflows.', { jsonLd: profilePageLd() });
  return (
    <main id="main" className="site-container page-shell bio-page">
      <header className="page-header">
        <Reveal className="md:col-span-8"><p className="type-meta section-index">Profile / Curriculum vitae</p><h1 className="type-display mt-4">About me<span className="hero-period">.</span></h1></Reveal>
        <Reveal delay={0.1} className="md:col-span-4 md:col-start-9">
          <p className="reading-copy">
            My background brings together editorial design, visual identity, digital interfaces and structured production workflows.
          </p>
          <a href={CV_URL} download={CV_FILE} className="site-action primary-action mt-6">
            <span className="inline-flex">
              <RollText>Download CV</RollText>
            </span>
            <span className="sr-only">(PDF)</span>
            <Magnetic>
              <span className="action-icon">
                <ArrowDown size={20} weight="bold" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5" />
              </span>
            </Magnetic>
          </a>
        </Reveal>
      </header>

      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
        <Reveal as="aside" delay={0.15} className="bio-sidebar lg:col-span-4">
          <h2 className="type-section mb-6">
            Skills &amp; tech
          </h2>
          <SkillsAccordion categories={skillCategories} id="skills" />
        </Reveal>

        <div className="bio-experience space-y-16 lg:col-span-8">
          <Reveal as="section" delay={0.2}>
            <h2 className="type-section mb-6">
              Professional experience
            </h2>
            <Accordion items={experiences} id="exp" />
          </Reveal>
          <Reveal as="section" delay={0.25}>
            <h2 className="type-section mb-6">
              Education &amp; certifications
            </h2>
            <Accordion items={education} id="edu" />
          </Reveal>
        </div>
      </div>
    </main>
  );
}