// Everything personal on the page lives in this folder.
// Edit these files; the components never need to change.

export const site = {
  name: 'Alex Lyu',
  initials: 'AL',
  school: 'Engineering + Computer Science · Swarthmore College, Class of 2029',
  description:
    'Alex Lyu — Engineering + CS at Swarthmore. Software that touches the physical world: NFC, edge AI, simulations and backend pipelines.',

  intro: [
    'I’m a sophomore studying engineering and computer science at Swarthmore. I want to build hardware and software that solve real problems and hope to do that at scale.',
    'Outside of golf, I compete as a Division III golfer for Swarthmore and love watching football, soccer, and basketball.',
  ],

  // Put your photo in public/ (e.g. public/photo.jpg) and set this to 'photo.jpg'.
  // Leave as null to show the placeholder tile.
  photo: 'photo.png' as string | null,

  contact: {
    heading: 'Contact me!',
    blurb: 'Looking for a Summer 2027 internship in software, hardware or AI.',
    email: 'slyu1@swarthmore.edu',
  },

  links: [
    { label: 'GitHub', text: 'github.com/your-handle', href: 'https://github.com/sininglyu' },
    { label: 'LinkedIn', text: 'linkedin.com/in/your-handle', href: 'https://www.linkedin.com/in/sining-lyu/' },
    // Put your resume at public/resume.pdf
    { label: 'Resume', text: 'Alex_Lyu_Resume.pdf', href: 'resume.pdf', internal: true },
  ],
};
