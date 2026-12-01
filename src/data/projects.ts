export type Project = {
  name: string;
  description: string;
  stack: string[];
  tag: string;
  featured: boolean;
  /** Link to a repo, demo or write-up. Leave empty for a card that doesn't link. */
  href?: string;
  /** Optional preview image in public/ (e.g. 'projects/demo.gif'). */
  image?: string;
  imageAlt?: string;
};

export const projects: Project[] = [
  {
    name: 'LeadOps pipeline migration',
    description:
      'Moving a seven-stage automated outreach pipeline at Voila onto its own deployed system. Led the migration plan, and it has shipped and is now in use by the company.',
    stack: ['Go', 'MySQL', 'Apache Pulsar'],
    tag: 'Internship',
    featured: true,
    href: 'https://voila.store',
  },
  {
    name: 'Dispersio v0.1',
    description:
      'A browser tool for plotting golf shot dispersion. Click the grid to log a shot, fine-tune its coordinates, edit it later, and export the pattern as an image.',
    stack: ['JavaScript', 'SVG', 'HTML/CSS'],
    tag: 'Golf + Web app',
    featured: true,
    href: 'https://github.com/sininglyu/dispersio0.1',
  },
  {
    name: 'Golf ball flight engine',
    description:
      'A physics model of a golf drive with gravity, drag and Magnus lift from backspin, integrated in 1 ms steps.',
    stack: ['Python', 'NumPy', 'Matplotlib'],
    tag: 'Simulation',
    featured: true,
    href: 'https://github.com/sininglyu/golfball-engine',
    image: 'projects/golf-engine.gif',
    imageAlt: 'Animation of three simulated drives: no air, drag only, and drag plus spin',
  },
  {
    name: 'WeDo Scratch editor fork',
    description:
      'A Scratch fork for YouCanTech, a nonprofit teaching K-8 kids to code with LEGO robots. Strips the editor down to what WeDo 2.0 can use, with a large Bluetooth connect button, robot names so kids pick the right one in a full room, and clear connection errors. Runs as a web app on Android tablets, Chromebooks and Windows, and as an Android app.',
    stack: ['JavaScript', 'React', 'Scratch GUI'],
    tag: 'Education',
    featured: true,
    href: 'https://github.com/sininglyu/youcantech-editor',
  },
  {
    name: 'Swatmagotchi',
    description:
      'A digital pet on an OLED screen, driven by the sensors built into a Circuit Playground Express. It reacts to temperature, light, sound, shaking and petting, so students can explore what a microcontroller can sense.',
    stack: ['CircuitPython', 'Circuit Playground Express', 'SSD1306 OLED', 'I2C'],
    tag: 'Hardware',
    featured: true,
    href: '',
  },
];
