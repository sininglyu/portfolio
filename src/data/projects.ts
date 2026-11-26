export type Project = {
  name: string;
  description: string;
  stack: string[];
  tag: string;
  featured: boolean;
  /** Link to a repo, demo or write-up. Leave empty for a card that doesn't link. */
  href?: string;
};

export const projects: Project[] = [
  {
    name: 'Capsule',
    description:
      'Tap an NFC disc with your phone to open a shared memory album of photos, video and voice notes. Sole engineer on the full MVP.',
    stack: ['React Native', 'Node', 'PostgreSQL', 'S3'],
    tag: 'Mobile + Hardware',
    featured: true,
    href: '',
  },
  {
    name: 'LeadOps pipeline migration',
    description:
      'Moving a five-stage automated outreach pipeline at Voila onto its own deployed system. Led the migration plan.',
    stack: ['Go', 'MySQL', 'Apache Pulsar'],
    tag: 'Internship',
    featured: true,
    href: '',
  },
  {
    name: 'Golf ball flight simulator',
    description:
      'A 3D physics model of a golf shot with drag, spin lift and wind, checked against launch-monitor data.',
    stack: ['TypeScript', 'Three.js', 'RK4'],
    tag: 'Simulation',
    featured: true,
    href: '',
  },
  {
    name: 'Edith',
    description:
      'A local-first personal AI assistant with memory that runs on my own hardware, built into an arc reactor prop.',
    stack: ['Ollama', 'Raspberry Pi'],
    tag: 'AI',
    featured: true,
    href: '',
  },
  {
    name: 'Returns OS',
    description: 'Finds purchases in Gmail you can still return and tracks every return deadline.',
    stack: ['Next.js', 'Prisma', 'PostgreSQL'],
    tag: 'Web app',
    featured: false,
    href: '',
  },
];
