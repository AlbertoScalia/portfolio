const A = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">
    {children}
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
)

export const skillCategories = [
  {
    title: 'UI & Digital Design',
    groups: [
      {
        label: 'Expertise',
        items: [
          'UI Design',
          'Design Systems',
          'Information Architecture',
          'User Flows',
          'Wireframing',
          'High-Fidelity Prototyping',
          'Usability Testing',
          'Responsive Web Design',
          'HTML/CSS',
        ],
      },
    ],
  },
  {
    title: 'Visual, Brand & Editorial Design',
    groups: [
      {
        label: 'Expertise',
        items: [
          'Visual Identity',
          'Brand Strategy',
          'Packaging Design',
          'Art Direction',
          'Editorial Design',
          'Book Design',
          'Layout Design',
          'Typography',
          'Grid Systems',
          'Pre-Press',
          'Print Production',
        ],
      },
    ],
  },
  {
    title: 'Design & Enterprise Tools',
    groups: [
      {
        label: 'Tools',
        items: [
          'Figma',
          'Adobe InDesign',
          'Illustrator',
          'Photoshop',
          'Affinity Suite',
          'Miro',
          'Uizard',
          'SAP Business One',
          'EKR KIT',
        ],
      },
    ],
  },
  {
    title: 'AI & Automation',
    groups: [
      {
        label: 'Workflows',
        items: ['AI-Assisted Design Workflows', 'Prompt Engineering', 'AI Agents', 'n8n'],
      },
      { label: 'Platforms', items: ['Lovable', 'Claude', 'ChatGPT', 'Gemini', 'Perplexity'] },
    ],
  },
  {
    title: 'Languages',
    groups: [
      { label: 'Italian', items: ['Native'] },
      {
        label: 'English',
        items: ['C2 – EF SET English Certificate (73/100)'],
      },
    ],
  },
]

export const experiences = [
  {
    date: 'Jun. 2026 – Present',
    title: 'Visual & Brand Designer (Freelance)',
    company: 'Gyada Cosmetics S.r.l.',
    sub: <A href="https://gyadacosmetics.com/">Gyada Cosmetics S.r.l.</A>,
    place: 'Catania, Italy',
    points: [
      [
        'Action',
        'Design packaging and visual communication across multiple cosmetic product lines, from structural layouts and mockups to print-ready artwork.',
      ],
      [
        'Result',
        'Define brand consistency guidelines for new product launches and streamline pre-press production workflows.',
      ],
    ],
  },
  {
    date: 'Feb. 2025 – Present',
    title: 'Visual & Editorial Designer (Freelance)',
    company: 'Forward magazine',
    sub: (
      <A href="https://forward.recentiprogressi.it/it/">
        Forward magazine (Il Pensiero Scientifico Editore)
      </A>
    ),
    place: 'Rome, Italy',
    points: [
      [
        'Action',
        'Lead editorial layout systems and cross-media visual identity for print and digital editions, aligning visual direction with editorial strategy.',
      ],
      [
        'Result',
        'Rebuild production workflows to shorten approval cycles and keep a consistent visual system across all issues.',
      ],
    ],
  },
  {
    date: 'May 2022 – May 2026',
    title: 'Visual & Editorial Designer (Freelance)',
    company: 'lay0ut magazine',
    sub: <A href="https://www.layoutmagazine.it/">lay0ut magazine</A>,
    place: 'Milan, Italy',
    points: [
      [
        'Action',
        'Designed editorial layouts, modular grid systems, and typographic hierarchies for print and digital publications.',
      ],
      [
        'Result',
        'Kept visual consistency and readability across issues and met every publishing deadline.',
      ],
    ],
  },
  {
    date: 'Jun. 2025 – Jan. 2026',
    title: 'Visual & Brand Designer',
    sub: <A href="https://www.life-electronics.com/it">Life Electronics S.p.A.</A>,
    place: 'Riposto (CT), Italy',
    points: [
      ['Action', 'Designed retail packaging and website/digital updates for electronic product lines.'],
      [
        'Result',
        'Synchronized technical product data through EKR KIT and SAP Business One, reducing manual data entry and speeding up time-to-market.',
      ],
    ],
  },
  {
    date: 'Jul. 2021 – Jan. 2026',
    title: 'Visual & Book Designer (Freelance)',
    sub: (
      <>
        Independent clients: Flaco Edizioni Group,{' '}
        <A href="https://editoririuniti.it">Editori Riuniti</A>,{' '}
        <A href="https://riccaeditore.it">Ricca Editore</A>, and other publishers
      </>
    ),
    place: 'Italy',
    points: [
      [
        'Action',
        'Developed visual identity, editorial systems, and typesetting for 12+ independent publishers and academic institutions.',
      ],
      ['Result', 'Delivered 50+ editorial and brand projects, all print-ready on schedule.'],
    ],
  },
  {
    date: 'Nov. 2021 – Jan. 2023',
    title: 'Graphic Design Intern',
    sub: <A href="https://letteraventidue.com/it/">LetteraVentidue Edizioni</A>,
    place: 'Syracuse, Italy',
    points: [
      [
        'Action',
        'Worked on book architecture, grid systems, and layout for international architecture monographs, including works by Umberto Riva and Giorgio Grassi.',
      ],
      ['Result', 'Supported production from first layout draft to final print-ready files.'],
    ],
  },
]

export const education = [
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
      [
        'Competencies',
        'UX/UI Discovery, Wireframing, User Testing, SEO Audit, Funnel Marketing, Meta/Google Ads, GA4, SQL, Looker Studio, AI Agent Design.',
      ],
    ],
  },
  {
    date: 'Sep. – Oct. 2024',
    title: 'UX Design Course',
    sub: <A href="https://corsoux.it">CorsoUx.it</A>,
    points: [['Competencies', 'Information Architecture, Wireframing, Interactive Prototyping.']],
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
    points: [
      [
        'Competencies',
        'Editorial Project Management, Editing, Proofreading, Publishing Supply Chain, Rights & Copyright.',
      ],
    ],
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
    points: [
      [
        'Competencies',
        'Editorial Design, Typography, Brand Identity, Web Design, Print Production, Design Theory.',
      ],
    ],
  },
]
