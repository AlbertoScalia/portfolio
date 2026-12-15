import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from '@phosphor-icons/react';
import Reveal from './Reveal';
import RollText from './RollText';

const img = (name) => `${import.meta.env.BASE_URL}assets/images/${name}`;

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
          roleDescription: `An editorial design project for Forward #37-44, a magazine published by Il Pensiero Scientifico Editore dedicated to healthcare and medical culture. The project encompasses the layout design and cover design for six consecutive issues across 2025–2026.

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
    <div className="space-y-4 text-sm leading-relaxed">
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
                      <strong className="font-semibold text-[color:var(--site-ink)]">{head}:</strong> {rest.join(': ')}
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
          const wide = count === 1 || (count >= 3 && (index === 0 || (index === count - 1 && count % 2 === 0)));
          return <GalleryFigure key={src} src={src} projectTitle={project.title} index={index} count={count} wide={wide} />;
        })}
      </div>
    </section>
  );
}

const featured = [1, 2, 7, 8].map((index) => projects[index]);
const categoryOf = (project) => sections.find((section) => section.projects.includes(project))?.title;
const projectId = (project) => project.title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const projectURL = (project) => `/?view=projects&project=${projectId(project)}`;
export const findProject = (id) => projects.find((project) => projectId(project) === id);

function ProjectCard({ project, eager = false, showNumber = true }) {
  const [failed, setFailed] = useState(false);
  return (
    <article className="studio-project-card group">
      <Link to={projectURL(project)} className="studio-project-link" aria-label={`View ${project.title}`} data-cursor="View">
        <div className="project-cover">
          {failed ? (
            <div className="project-image-fallback" role="img" aria-label={`${project.title} (image unavailable)`}>
              {showNumber && <span className="type-meta">{numberOf(project)}</span>}
              <span>{project.title}</span>
              <span className="type-meta">Image unavailable</span>
            </div>
          ) : (
            <img
              className="project-image"
              src={project.image}
              alt={`${project.title}, project preview`}
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              onError={() => setFailed(true)}
            />
          )}
          {showNumber && <span className="folio-cover-number type-meta" aria-hidden="true">/{numberOf(project)}</span>}
          <span className="studio-cover-arrow" aria-hidden="true"><ArrowUpRight size={25} weight="bold" /></span>
        </div>
        <div className="studio-project-caption">
          <div>
            <p className="type-meta">{categoryOf(project)}</p>
            <h3 className="type-project">{project.title}</h3>
          </div>
          <ArrowUpRight className="studio-project-small-arrow" size={22} weight="bold" aria-hidden="true" />
        </div>
      </Link>
    </article>
  );
}

export function ProjectDetail({ project }) {
  const index = projects.indexOf(project);
  const related = [projects[(index + 1) % projects.length], projects[(index + 2) % projects.length]];
  return (
    <article className="site-container page-shell studio-case">
      <Link className="site-action studio-link studio-back" to="/?view=projects"><span className="action-icon"><ArrowLeft size={20} weight="bold" aria-hidden="true" /></span>All projects</Link>
      <div className="studio-index type-meta"><span>{numberOf(project)} / {total}</span><span>( Case study )</span><span>{categoryOf(project)}</span></div>
      <Reveal as="h1" className="type-display studio-case-title">{project.title}<span className="hero-period">.</span></Reveal>
      <figure className="studio-case-cover"><FadeImage key={project.image} src={project.image} alt={`${project.title}, original project cover`} className="block h-auto w-full object-contain" eager /></figure>
      <section className="studio-case-info"><div><p className="type-meta mb-3">Disciplines</p><ul>{project.badges.map((badge) => <li key={badge} className="type-project">{badge}</li>)}</ul></div><div><h2 className="type-meta mb-3">Project / Overview</h2><p className="studio-statement studio-case-summary">{project.subtitle}</p></div></section>
      <section className="studio-case-info"><h2 className="type-meta">Project &amp; role</h2><Description text={project.details.roleDescription} /></section>
      <ProjectGallery project={project} />
      <section className="studio-related"><div className="studio-index type-meta"><span>Next</span><span>( More projects )</span><span>02</span></div><div className="studio-project-grid studio-archive-grid">{related.map((next) => <ProjectCard key={next.title} project={next} />)}</div></section>
    </article>
  );
}

export default function Work({ archive = false }) {
  const [discipline, setDiscipline] = useState('All');
  const visible = archive ? (discipline === 'All' ? projects : projects.filter((project) => categoryOf(project) === discipline)) : featured;
  return (
    <section id="work" aria-labelledby="work-title" tabIndex={-1} className={`site-container ${archive ? 'page-shell' : 'studio-section studio-selected'}`}>
      {archive ? (
        <header className="page-header">
          <Reveal className="md:col-span-8">
            <p className="type-meta section-index">Index / Archive / All</p>
            <h1 id="work-title" className="studio-page-title mt-4">
              Projects<span className="hero-period">.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-4 md:col-start-9">
            <p className="reading-copy">A selection of projects across editorial, brand and digital design.</p>
          </Reveal>
        </header>
      ) : (
        <>
          <div className="studio-index type-meta">
            <span>02</span>
            <span>( Projects )</span>
            <span>Selection</span>
          </div>
          <div className="studio-work-heading">
            <Reveal as="h2" id="work-title" className="type-display">
              Selected works<span className="hero-period">.</span>
            </Reveal>
            <p className="reading-copy">A selection of projects across editorial, brand and digital design.</p>
          </div>
        </>
      )}
      {archive && (
        <>
          <div className="work-toolbar">
            <div role="group" aria-label="Filter projects by discipline" className="work-filters">
              {[['All', projects.length], ...sections.map((section) => [section.title, section.projects.length])].map(([label, count]) => (
                <button key={label} type="button" className="work-filter" aria-pressed={discipline === label} onClick={() => setDiscipline(label)}>
                  {label}
                  <span className="filter-count" aria-hidden="true">{String(count).padStart(2, '0')}</span>
                </button>
              ))}
            </div>
          </div>
          <p role="status" className="type-meta work-result">Showing {visible.length} of {projects.length} projects</p>
        </>
      )}
      <div className={`studio-project-grid ${archive ? 'studio-archive-grid' : 'grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2'}`}>
        {visible.map((project, index) => (
          <ProjectCard key={project.title} project={project} eager={index === 0} showNumber={archive} />
        ))}
      </div>
      <div className="studio-work-end">
        {archive ? (
          <a href="https://www.behance.net/gallery/244847487/Personal-Portfolio-2021-2026" target="_blank" rel="noopener noreferrer" className="site-action studio-link">
            <RollText>Full archive on Behance</RollText>
            <span className="action-icon"><ArrowUpRight size={22} weight="bold" aria-hidden="true" /></span>
          </a>
        ) : (
          <Link to="/?view=projects" className="site-action primary-action">
            <RollText>All projects / {total}</RollText>
            <span className="action-icon"><ArrowUpRight size={22} weight="bold" aria-hidden="true" /></span>
          </Link>
        )}
      </div>
    </section>
  );
}