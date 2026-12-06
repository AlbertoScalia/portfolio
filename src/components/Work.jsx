import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import useMotionPref from '../hooks/useMotionPref';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from '@phosphor-icons/react';
import Reveal from './Reveal';
import Magnetic from './Magnetic';
import RollText from './RollText';

const img = (name) => `${import.meta.env.BASE_URL}assets/images/${name}`;

const keepWords = (text) =>
  text.split(' ').map((word, i, all) => (
    <span key={i} className={word.includes('-') ? 'whitespace-nowrap' : undefined}>
      {word}
      {i < all.length - 1 ? ' ' : ''}
    </span>
  ));

function FadeImage({ src, alt, className = '', wrapperClassName = 'bg-[color:var(--site-background)]', eager = false, onAvailable }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const markLoaded = useCallback(() => {
    setLoaded(true);
    onAvailable?.(true);
  }, [onAvailable]);
  const imageRef = useCallback((element) => {
    if (element?.complete && element.naturalWidth > 0) markLoaded();
  }, [markLoaded]);

  return (
    <div className={wrapperClassName}>
      {failed ? <div className="gallery-unavailable type-meta" role="img" aria-label={`${alt} (image unavailable)`}>Image unavailable</div> : <img
        ref={imageRef}
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={markLoaded}
        onError={() => {
          setFailed(true);
          onAvailable?.(false);
        }}
        className={`${className} motion-safe:transition-opacity motion-safe:duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />}
    </div>
  );
}

const sections = [
  {
    title: 'UX/UI Design',
    description:
      'I design interfaces where visual hierarchy does the heavy lifting — reducing friction, guiding attention, and making the next action feel obvious.',
    projects: [
      {
        title: 'Isola Bio',
        subtitle:
          'Redesign of the Isola Bio website in desktop and mobile versions, with updated visual hierarchy, layout system, and responsive design.',
        image: img('cover-project1.webp'),
        badges: ['UX/UI Design', 'Web Design'],
        details: {
          roleDescription: `A narrative e-commerce project for "Isola Bio" designed to transform brand identity into a fluid and accessible shopping experience. The platform spans both desktop and mobile web interfaces, featuring interactive banners and custom graphics tailored for organic products.

My role covered the full project execution across four key phases:
- Discovery & Strategy: Conducted 1 quantitative survey, 5 competitor analyses, and created 3 user personas with journey maps.
- User Experience (UX): Developed an optimized sitemap, over 10 wireframe screens, and e-commerce navigation flows.
- UI & Visual Design: Built an atomic design system, high-fidelity interactive prototypes, and custom graphical assets.
- User Testing & Validation: Conducted 5 moderated test sessions, achieving a 100% completion rate and an 87.2/100 SUS score.`,
          additionalImages: ['detail1.webp', 'detail2.webp', 'detail3.webp', 'detail4.webp', 'detail5.webp'].map(img),
        },
      },
      {
        title: 'Glacier',
        subtitle:
          'Design a mobile app for extreme cold-weather adventure travel. The challenge was creating an interface that felt immersive and destination-specific without sacrificing usability in a content-heavy travel context.',
        image: img('cover-project2.webp'),
        badges: ['UX/UI Design', 'App Design'],
        details: {
          roleDescription: `A UX/UI design project for "GLACIER - born to be cold", a mobile application dedicated to extreme cold-weather adventure travel. The app features a landing/onboarding screen with options to sign in or register, a home feed with featured expeditions (e.g., Northern Lights in Iceland, North Fjords, Ice Fishing), and curated destination cards.

My role encompassed the end-to-end design process over an 8-week timeline, including user research, user flows, information architecture, sketching, wireframing, UI design, and prototyping. Various design and research tools were utilized to craft the experience, including Figma, Adobe Photoshop, Adobe InDesign, Whimsical, Sketch, Google Forms, and pencil & paper.`,
          additionalImages: ['detail6.webp', 'detail7.webp', 'detail8.webp', 'detail9.webp'].map(img),
        },
      },
    ],
  },
  {
    title: 'Editorial Design',
    description:
      'I design editorial systems — magazines, book series, and cultural projects — where visual consistency and strategic clarity are the same thing.',
    projects: [
      {
        title: 'Forward magazine',
        subtitle:
          'Il Pensiero Scientifico Editore entrusted me with the visual design and layout of four consecutive issues of Forward, their magazine dedicated to healthcare and medical culture.',
        image: img('cover-project3.webp'),
        badges: ['Editorial Design', 'Layout'],
        details: {
          roleDescription: `An editorial design project for Forward #37-43, a magazine published by Il Pensiero Scientifico Editore dedicated to healthcare and medical culture. The project encompasses the layout design and cover design for six consecutive issues across 2025–2026.

My role involved designing the interior spreads to balance complex data, infographics, expert interviews, and long-form articles within a clean, authoritative grid system.`,
          additionalImages: ['detail10.webp', 'detail11.webp', 'detail12.webp', 'detail13.webp', 'detail14.webp'].map(img),
        },
      },
      {
        title: 'lay0ut magazine',
        subtitle:
          'Design a new issue of lay0ut magazine as a standalone editorial project with a specific structural constraint: free signatures, like a newspaper, rather than a fixed page sequence.',
        image: img('cover-project4.webp'),
        badges: ['Editorial Design', 'Layout'],
        details: {
          roleDescription: `An editorial design project for lay0ut magazine, an independent Italian cultural magazine, spanning from 2022 to 2025.

My role focused on the magazine's layout and cover design, developed in collaboration with Giorgia Di Carlo. I worked on ensuring each issue maintained a distinct visual identity while prioritizing conceptual coherence, typographic experimentation, and overall visual consistency across the interior editorial spreads and covers.`,
          additionalImages: ['detail15.webp', 'detail16.webp', 'detail17.webp', 'detail18.webp'].map(img),
        },
      },
      {
        title: 'Le chitarre del Pedrollo',
        subtitle:
          'Layout and cover design for a scholarly volume documenting the historic guitar collection of the Conservatoire of Vicenza "Arrigo Pedrollo", combining full-bleed instrument photography with bilingual Italian-English text.',
        image: img('cover-project5.webp'),
        badges: ['Editorial Design', 'Book Design'],
        details: {
          roleDescription: `A book design project for "Le chitarre del Pedrollo / The Guitar Collection at the Conservatoire of Vicenza" (2024–2025), edited by Stefano Grondona and Dimitri Milleri. The volume documents a historic collection of guitars with a refined yet rigorous editorial approach, full-bleed photography of the instruments, and bilingual Italian-English content.

My role, in collaboration with Giorgia Di Carlo, focused on designing the cover and interior spreads, balancing visual documentation, detailed captions, and bilingual text hierarchy across the book.`,
          additionalImages: ['detail19.webp'].map(img),
        },
      },
      {
        title: 'Flacowski',
        subtitle:
          'Interior layout design for a large number of titles published by Flaco Edizioni Group (2023–2025), creating consistent yet adaptable typographic systems for high-volume publishing.',
        image: img('cover-project6.webp'),
        badges: ['Editorial Design', 'Book Design'],
        details: {
          roleDescription: `An editorial layout project for Flacowski (Flaco Edizioni Group), spanning 2023–2025 across a broad catalogue of published titles.

My role focused on developing consistent yet adaptable interior typographic systems designed to support a high-volume publishing output while preserving readability and visual coherence across diverse book formats and topics.`,
          additionalImages: ['detail20.webp'].map(img),
        },
      },
    ],
  },
  {
    title: 'Brand Identity',
    description:
      'Visual identities and printed pieces that hold together across posters, programs and social, built to last beyond a single campaign.',
    projects: [
      {
        title: 'Cassandra',
        subtitle:
          'An art installation at Spazio Volta in Bergamo needed a printed piece that functioned as both documentation and object — something a visitor would keep, not discard.',
        image: img('cover-project7.webp'),
        badges: ['Graphic Design', 'Poster Art'],
        details: {
          roleDescription: `A graphic design project for Cassandra - Mozzarella Light, featuring a folding poster created for an art installation by the artistic duo Mozzarella Light, exhibited at Spazio Volta in Bergamo in 2023.

My role focused on designing the folding poster layout, combining a moody, texture-rich photographic image of the installation with an experimental typographic treatment for the main title and text layouts.`,
          additionalImages: ['detail21.webp', 'detail22.webp'].map(img),
        },
      },
      {
        title: 'Sócrates. Sport, Storie, Società',
        subtitle:
          'A recurring festival needed an identity strong enough to anchor multiple editions while staying flexible across posters, programs, social, and merchandise.',
        image: img('cover-project8.webp'),
        badges: ['Social Media', 'Branding'],
        details: {
          roleDescription: `A full festival identity project for SÓCRATES – Sport Storie Società, a sports literature and culture event organized by Scuola del libro and Liberi Nantes in Rome between 2021 and 2023.

My role, in collaboration with Giorgia Di Carlo, focused on designing the complete visual identity for the festival, which was applied across posters, printed program guides, and promotional materials over multiple editions of the event.`,
          additionalImages: ['detail23.webp', 'detail24.webp'].map(img),
        },
      },
      {
        title: 'Life Electronics',
        subtitle:
          'Visual identity, technical catalogs, and product packaging system for Life, a Catania-based electronics firm, built around clear information architecture and red-and-white industrial branding.',
        image: img('cover-project9.webp'),
        badges: ['Graphic Design', 'Branding'],
        details: {
          roleDescription: `Developed for a Catania-based electronics company, this visual identity and packaging project unifies technical brochures, product boxes, and digital news sheets through a structured visual hierarchy tailored for installers and technical professionals.
Grounded in high-stakes information architecture, the system balances dense technical specifications, regulatory symbols, and spatial constraints with commercial clarity. A clean white-and-red palette pairs crisp sans-serif typography, structured specification tables, and technical icons across multi-fold catalogs, LED lighting packaging, and gas detector boxes.`,
          additionalImages: ['detail25.webp', 'detail26.webp'].map(img),
        },
      },
      {
        title: 'Evaporato in una nuvola rossa',
        subtitle:
          'Academic exhibition identity for Evaporato in una nuvola rossa, combining bold geometric typography, red accents, and a halftone portrait across posters, banners, and event collateral.',
        image: img('cover-project10.webp'),
        badges: ['Graphic Design', 'Branding'],
        details: {
          roleDescription: `Developed as an academic project for a cultural exhibition, Evaporato in una nuvola rossa explores a cohesive visual identity across print and environmental touchpoints. The system pairs heavy geometric sans-serif lettering with lighter typographic weights and selective red accents against dark charcoal surfaces.

A halftone portrait of a singer anchors the key visual, establishing an expressive editorial and musical mood. The identity system is applied across outdoor posters, roll-up banners, envelopes, and multi-colored event cards in charcoal, ochre, olive green, and blue.`,
          additionalImages: ['detail27.webp', 'detail28.webp', 'detail29.webp'].map(img),
        },
      },
    ],
  },
];

function Description({ text }) {
  return (
    <div className="space-y-4 text-sm leading-relaxed text-[color:var(--site-deep-red)]">
      {text.split('\n\n').map((block, i) => {
        const lines = block.split('\n');
        const intro = lines.filter((l) => !l.startsWith('- ')).join(' ');
        const items = lines.filter((l) => l.startsWith('- ')).map((l) => l.slice(2).trim());

        return (
          <div key={i} className="space-y-3">
            {intro && <p>{intro}</p>}

            {items.length > 0 && (
              <ul className="list-disc space-y-2 pl-5 marker:text-[color:var(--site-red)]">
                {items.map((item, j) => {
                  const [head, ...rest] = item.split(': ');

                  return rest.length ? (
                    <li key={j}>
                      <strong className="font-semibold text-[color:var(--site-red)]">{head}:</strong> {rest.join(': ')}
                    </li>
                  ) : (
                    <li key={j}>{item}</li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

// A single filter for the whole project index. Dark values map to #C8271F,
// light values map to #EBEAE5; the detail gallery never uses this filter.
function CoverFilter() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" className="absolute overflow-hidden pointer-events-none">
      <defs>
        <filter id="portfolio-cover-duotone" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0" />
          <feComponentTransfer>
            <feFuncR type="linear" slope="0.137254902" intercept="0.784313725" />
            <feFuncG type="linear" slope="0.764705882" intercept="0.152941176" />
            <feFuncB type="linear" slope="0.776470588" intercept="0.121568627" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
  );
}

const projects = sections.flatMap((section) => section.projects);
const numberOf = (project) => String(projects.indexOf(project) + 1).padStart(2, '0');
const total = String(projects.length).padStart(2, '0');

function GalleryFigure({ src, projectTitle, index, count, wide }) {
  const [available, setAvailable] = useState(false);
  const number = String(index + 1).padStart(2, '0');

  return (
    <figure className={`min-w-0 ${wide ? 'md:col-span-2' : ''}`}>
      <FadeImage
        src={src}
        alt={`${projectTitle}, detail ${index + 1} of ${count}`}
        className="block h-auto w-full object-contain"
        onAvailable={setAvailable}
      />
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[color:var(--site-rule)] pt-3">
        <span className="type-meta">Detail / {number}</span>
        {available && (
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${projectTitle}, detail ${index + 1}, full size (opens in a new tab)`}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium hover:underline"
          >
            Full size <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
      </figcaption>
    </figure>
  );
}

function ProjectGallery({ project }) {
  const images = project.details.additionalImages;
  const count = images.length;
  if (!count) return null;

  return (
    <section aria-labelledby="project-gallery">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-t border-[color:var(--site-rule)] pt-5 md:mb-8">
        <h3 id="project-gallery" className="type-section">Project details</h3>
        <span className="type-meta">{String(count).padStart(2, '0')} {count === 1 ? 'image' : 'images'}</span>
      </div>
      <div className="grid grid-cols-1 items-start gap-x-6 gap-y-8 md:grid-cols-2 md:gap-y-12 lg:gap-x-8">
        {images.map((src, index) => {
          // One image is full width; two images share a row. Larger sets open
          // with a full-width feature and end full width if a pair is incomplete.
          const wide = count === 1 || (count >= 3 && (index === 0 || (index === count - 1 && count % 2 === 0)));
          return <GalleryFigure key={src} src={src} projectTitle={project.title} index={index} count={count} wide={wide} />;
        })}
      </div>
    </section>
  );
}

function ProjectModal({ project, previousProject, nextProject, onPrevious, onNext, onClose }) {
  const reduce = useMotionPref();
  const overlay = useRef(null);
  const panel = useRef(null);
  const closeBtn = useRef(null);

  useEffect(() => {
    const previous = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const background = Array.from(document.querySelectorAll('main, footer, header'))
      .filter((element) => !overlay.current?.contains(element));
    const previousInert = background.map((element) => element.hasAttribute('inert'));
    background.forEach((element) => element.setAttribute('inert', ''));
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus({ preventScroll: true });

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]'))
        .filter((el) => el.getClientRects().length > 0);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (!panel.current.contains(document.activeElement) || (e.shiftKey && document.activeElement === first) || (!e.shiftKey && document.activeElement === last)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      background.forEach((element, index) => {
        if (!previousInert[index]) element.removeAttribute('inert');
      });
      document.body.style.overflow = previousOverflow;
      if (previous?.isConnected) previous.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  useEffect(() => {
    overlay.current?.scrollTo?.({ top: 0, behavior: 'auto' });
    closeBtn.current?.focus({ preventScroll: true });
  }, [project.title]);

  return (
    <motion.div
      ref={overlay}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.2 }}
      onClick={onClose}
      className="project-overlay fixed inset-0 z-[200] overflow-y-auto overscroll-contain"
    >
      <motion.div
        ref={panel}
        key={project.title}
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-intro"
        onClick={(e) => e.stopPropagation()}
        className="project-panel"
      >
        <div className="project-modal-bar">
          <span className="type-meta">Case study / {numberOf(project)} — {total}</span>
          <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close project details" className="site-action shrink-0">
            <span className="hidden text-sm font-medium sm:inline">Close</span>
            <span className="action-icon"><X size={20} weight="bold" aria-hidden="true" /></span>
          </button>
        </div>

        <div className="project-panel-content">
          {/* Editorial introduction: the title and story stay separate from the metadata. */}
          <header className="grid items-start gap-6 md:grid-cols-12 md:gap-8">
            <div className="min-w-0 md:col-span-8">
              <p className="type-meta mb-3">Selected work / {numberOf(project)}</p>
              <h2 id="project-modal-title" className="type-display">{keepWords(project.title)}</h2>
              <p id="project-modal-intro" className="reading-copy mt-5 md:mt-7">{project.subtitle}</p>
            </div>
            <dl className="grid min-w-0 grid-cols-1 gap-4 border-t border-[color:var(--site-rule)] pt-4 md:col-span-4 md:col-start-9 md:gap-5">
              <div>
                <dt className="type-meta mb-2">Discipline</dt>
                <dd className="flex flex-wrap gap-2">
                  {project.badges.map((badge) => <span key={badge} className="skill-tag">{badge}</span>)}
                </dd>
              </div>
            </dl>
          </header>

          {/* The original, unfiltered project cover. */}
          <figure className="mt-8 md:mt-12">
            <FadeImage key={project.image} src={project.image} alt={`${project.title}, original project cover`} className="block h-auto w-full object-contain" eager />
            <figcaption className="type-meta mt-3 border-t border-[color:var(--site-rule)] pt-3">Project / {numberOf(project)} — Overview</figcaption>
          </figure>

          <section aria-labelledby="project-role" className="my-12 grid items-start gap-5 border-t border-[color:var(--site-rule)] pt-6 md:my-16 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <p className="type-meta mb-3">About the project</p>
              <h3 id="project-role" className="type-section">Project &amp; role</h3>
            </div>
            <div className="min-w-0 md:col-span-8"><Description text={project.details.roleDescription} /></div>
          </section>

          <ProjectGallery project={project} />

          <nav aria-label="Browse projects" className="project-modal-navigation">
            {previousProject && <button type="button" onClick={onPrevious} className="site-action modal-neighbor">
              <span className="action-icon"><ArrowLeft size={20} weight="bold" aria-hidden="true" /></span>
              <span className="min-w-0"><span className="type-meta block mb-2">Previous / {numberOf(previousProject)}</span><span className="type-project block">{keepWords(previousProject.title)}</span></span>
            </button>}
            {nextProject && <button type="button" onClick={onNext} className="site-action modal-neighbor modal-next">
              <span className="min-w-0"><span className="type-meta block mb-2">Next / {numberOf(nextProject)}</span><span className="type-project block">{keepWords(nextProject.title)}</span></span>
              <span className="action-icon"><ArrowRight size={20} weight="bold" aria-hidden="true" /></span>
            </button>}
          </nav>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project, category, onOpen, eager = false }) {
  const [failed, setFailed] = useState(false);
  return (
    // The article is nested inside a neutral grid cell so the legacy
    // .project-card:nth-child rules cannot change the new grid's column spans.
    <div className="min-w-0">
      <article className="project-card group relative min-w-0" data-cursor="View">
        <div className="project-cover" data-duotone="true">
          {failed ? (
            <div className="project-image-fallback" role="img" aria-label={`${project.title} (image unavailable)`}>
              <span className="type-meta">{numberOf(project)}</span>
              <span className="text-sm font-semibold">{project.title}</span>
              <span className="type-meta">Image unavailable</span>
            </div>
          ) : (
            <img src={project.image} alt={`${project.title}, project preview`} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} className="project-image" style={{ filter: 'url(#portfolio-cover-duotone)' }} />
          )}
        </div>
        <div className="pt-2">
          <div className="type-meta flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
            <span>{category}</span>
            <span aria-hidden="true">{numberOf(project)}</span>
          </div>
          <h3 className="min-w-0">
            <button type="button" onClick={() => onOpen(project)} aria-haspopup="dialog" className="project-open text-base font-semibold leading-snug">
              <span className="min-w-0 break-words">{project.title}</span>
              <ArrowUpRight size={19} weight="bold" aria-hidden="true" className="project-arrow shrink-0" />
            </button>
          </h3>
        </div>
      </article>
    </div>
  );
}

export default function Work() {
  const [selected, setSelected] = useState(null);
  const [discipline, setDiscipline] = useState('All');
  const closeModal = useCallback(() => setSelected(null), []);
  const visibleSections = discipline === 'All' ? sections : sections.filter(section => section.title === discipline);
  const visibleProjects = visibleSections.flatMap(section => section.projects);
  const selectedIndex = visibleProjects.indexOf(selected);
  const previousProject = selectedIndex > 0 ? visibleProjects[selectedIndex - 1] : null;
  const nextProject = selectedIndex >= 0 && selectedIndex < visibleProjects.length - 1 ? visibleProjects[selectedIndex + 1] : null;

  return (
    <section id="work" aria-labelledby="work-title" tabIndex={-1} className="site-container work-section">
      <CoverFilter />
      <header className="section-header work-header">
        <Reveal className="md:col-span-8"><p className="type-meta section-index">01 / Portfolio</p><h2 id="work-title" className="type-section mt-2">Selected work <span className="work-title-count">({total})</span></h2></Reveal>
        <Reveal as="p" className="text-sm leading-relaxed text-[color:var(--site-deep-red)] md:col-span-4" delay={0.06}>A selection of projects across editorial, brand and digital design.</Reveal>
      </header>
      <div className="work-toolbar">
        <div role="group" aria-label="Filter projects by discipline" className="work-filters">
          {[['All', projects.length], ...sections.map(section => [section.title, section.projects.length])].map(([label, count]) => (
            <button type="button" key={label} aria-pressed={discipline === label} onClick={() => setDiscipline(label)} className="work-filter"><span>{label}</span><span aria-hidden="true" className="filter-count">{String(count).padStart(2, '0')}</span></button>
          ))}
        </div>
      </div>
      <div className="my-4 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
        <p className="type-meta" role="status">Showing {visibleProjects.length} of {projects.length} projects</p>
        {discipline !== 'All' && <p className="max-w-[65ch] text-sm leading-relaxed text-[color:var(--site-deep-red)]">{visibleSections[0].description}</p>}
      </div>
      <div className="grid grid-cols-1 items-start gap-x-5 gap-y-6 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {visibleSections.flatMap((section) => section.projects.map((project) => (
          <ProjectCard key={project.title} project={project} category={section.title} eager={visibleProjects[0] === project} onOpen={setSelected} />
        )))}
      </div>
      <div className="archive-link">
        <span className="type-meta">More / Full archive</span>
        <a href="https://www.behance.net/gallery/244847487/Personal-Portfolio-2021-2026" target="_blank" rel="noopener noreferrer" className="site-action"><RollText>View the full archive on Behance</RollText><Magnetic><span className="action-icon"><ArrowUpRight size={20} weight="bold" aria-hidden="true" /></span></Magnetic></a>
      </div>
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {selected && <ProjectModal key="project-modal" project={selected} previousProject={previousProject} nextProject={nextProject} onPrevious={() => setSelected(previousProject)} onNext={() => setSelected(nextProject)} onClose={closeModal} />}
        </AnimatePresence>, document.body
      )}
    </section>
  );
}
