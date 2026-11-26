// Everything personal on the page lives in this folder.
// Edit these files; the components never need to change.

export const site = {
  name: 'Alex Lyu',
  initials: 'AL',
  school: 'Engineering + Computer Science · Swarthmore College, Class of 2029',
  description:
    'Alex Lyu — Engineering + CS at Swarthmore. Software that touches the physical world: NFC, edge AI, simulations and backend pipelines.',

  intro: [
    'I’m a sophomore studying engineering and computer science at Swarthmore. I like software that touches the physical world: NFC hardware, edge AI, physics simulations and the backend pipelines behind them.',
    'Right now I’m an AI agent intern at Voila, a fan merchandise platform, where I’m migrating an automated outreach pipeline to its own deployed system.',
  ],

  // Put your photo in public/ (e.g. public/photo.jpg) and set this to 'photo.jpg'.
  // Leave as null to show the placeholder tile.
  photo: null as string | null,

  contact: {
    heading: 'Let’s talk',
    blurb: 'Looking for a Summer 2027 internship in software, hardware or AI.',
    email: 'alex@example.com',
  },

  links: [
    { label: 'GitHub', text: 'github.com/your-handle', href: 'https://github.com/your-handle' },
    { label: 'LinkedIn', text: 'linkedin.com/in/your-handle', href: 'https://www.linkedin.com/in/your-handle' },
    // Put your resume at public/resume.pdf
    { label: 'Resume', text: 'Alex_Lyu_Resume.pdf', href: 'resume.pdf', internal: true },
  ],
};
