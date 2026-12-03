/**
 * Profile and site-wide settings. Every section reads from here or from a
 * sibling data file, so content edits never touch component markup.
 */

export const profile = {
  name: 'Farhan Mahmood',
  firstName: 'Farhan',
  monogram: 'FM',
  role: 'Full Stack Developer',
  focus: 'AI solutions, LLMs & RAG · IoT at heart',
  location: 'Malappuram, Kerala, India',
  pitch:
    'I turn messy real-world problems into working software, end to end. My AI work is built to be trusted: structured outputs, validated responses and safety rules that live in code.',
  email: 'fmahmoodn@gmail.com',
  phone: { display: '+91 70345 88564', href: 'tel:+917034588564' },
} as const;

export const seo = {
  title: 'Farhan Mahmood -Full Stack Developer & AI Solutions',
  description:
    'Full stack developer building Django, FastAPI and React products with trustworthy LLM features. Based in Kerala, India. Open to work and freelance.',
} as const;

export interface SocialLink {
  label: string;
  href: string;
}

export const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/MrFByte' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/farhan-mahmood-n/' },
  { label: 'Medium', href: 'https://medium.com/@farhanmn' },
];

export const navLinks = [
  { label: 'Journey', href: '/journey/' },
  { label: 'Work', href: '/work/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/#contact' },
] as const;

/** Small floating chips around the hero portrait. */
export const orbitChips = ['</> Django · React', 'LLMs', 'IoT · ESP32', 'FastAPI'] as const;

/**
 * Live "open to work" status. Edit the gist's status.json to change it without
 * a redeploy: { "openToWork": true, "message": "Open to work & freelance" }
 */
export const STATUS_URL =
  'https://gist.githubusercontent.com/MrFByte/06f34b5beafedfb1ad517551ed9a1a16/raw/status.json';

/** Serverless endpoint that forwards contact-form messages to Discord. */
export const CONTACT_ENDPOINT = 'https://portfolio-contact-link.vercel.app/api/discord-contact';
