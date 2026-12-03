import type { ImageMetadata } from 'astro';
import dburst from '../assets/projects/dburst.png';
import studyzed from '../assets/projects/studyzed.png';
import gitgauge from '../assets/projects/gitgauge.png';
import sportsmaxx from '../assets/projects/sportsmaxx.png';
import cocooking from '../assets/projects/cocooking.png';
import letschatbuddy from '../assets/projects/letschatbuddy.png';
import eezystore from '../assets/projects/eezystore.png';
import deltaTms from '../assets/projects/delta-tms.jpg';
import aquatika from '../assets/projects/aquatika.png';

export const categories = ['All', 'AI', 'Full Stack', 'IoT'] as const;
export type Category = Exclude<(typeof categories)[number], 'All'>;

export interface Project {
  title: string;
  category: Category;
  summary: string;
  stack: string[];
  /** Screenshot in src/assets/projects. Omit to show the patterned placeholder. */
  image?: ImageMetadata;
  demoUrl?: string;
  codeUrl?: string;
}

const gh = (repo: string) => `https://github.com/MrFByte/${repo}`;

export const projects: Project[] = [
  {
    title: 'NurQ',
    category: 'AI',
    summary:
      'An AI clinical intake assistant. A state machine runs the patient interview, and triage safety is code-owned: urgency can only go up, and critical cases end with no appointment issued.',
    stack: ['FastAPI', 'React', 'Groq', 'Whisper', 'PostgreSQL'],
    demoUrl: 'https://patient-nurq.vercel.app',
    codeUrl: gh('NurQ-Smart-Medical-Assistant'),
  },
  {
    title: 'D-Burst',
    category: 'AI',
    summary:
      'Describe an interface in plain language and get a live, editable UI. Every LLM response is validated against a component schema, and edits are JSON Patches, so undo needs no new LLM call.',
    stack: ['Django', 'React', 'Groq', 'Gemini', 'Redis'],
    image: dburst,
    demoUrl: 'https://dburst-ui-generator.vercel.app',
    codeUrl: gh('dburst-UI-generator'),
  },
  {
    title: 'StudyZed',
    category: 'Full Stack',
    summary:
      'A tutoring platform built as microservices: users, sessions, payments, notifications and video, connected by Kafka events and deployed on Kubernetes on GCP.',
    stack: ['Django', 'Kafka', 'Kubernetes', 'Stripe', 'React'],
    image: studyzed,
    demoUrl: 'https://frontend-study-zed.vercel.app',
    codeUrl: gh('StudyZed-Backend'),
  },
  {
    title: 'GitGauge',
    category: 'AI',
    summary:
      'Screens candidates from their GitHub profiles. Scores skills 1 to 5 with evidence, runs jobs in the background, and validates every LLM report with Pydantic.',
    stack: ['FastAPI', 'Groq', 'Gemini', 'Redis', 'PostgreSQL'],
    image: gitgauge,
    demoUrl: 'https://gitgauge.onrender.com/',
    codeUrl: gh('GitGauge'),
  },
  {
    title: 'SportsMaxx',
    category: 'Full Stack',
    summary:
      'A sports-gear store with Razorpay payments and refunds, coupons, an admin dashboard and PDF and Excel reports, deployed with Docker and Nginx on AWS EC2.',
    stack: ['Django', 'PostgreSQL', 'Razorpay', 'Docker', 'AWS'],
    image: sportsmaxx,
    codeUrl: gh('Sportsmaxx-Dockerized'),
  },
  {
    title: 'CoCooking',
    category: 'AI',
    summary:
      'A cooking assistant for beginners. Tell it what is in your kitchen and it walks you through a meal step by step.',
    stack: ['React', 'Supabase', 'Gemini', 'Groq'],
    image: cocooking,
    demoUrl: 'https://co-cooking-react-repo.vercel.app',
    codeUrl: gh('co-cooking---React-Repo'),
  },
  {
    title: 'LetsChatBuddy',
    category: 'Full Stack',
    summary:
      'Connect, express interest, and chat in real time once the interest is accepted. WebSockets on Django Channels with Redis.',
    stack: ['React', 'Django', 'WebSocket', 'Redis'],
    image: letschatbuddy,
    demoUrl: 'https://lets-chat-buddy.vercel.app/',
    codeUrl: gh('LetsChatBuddy'),
  },
  {
    title: 'EezyStore',
    category: 'Full Stack',
    summary: 'An online store template anyone can clone and configure for their own shop.',
    stack: ['React', 'Tailwind', 'Django', 'JWT'],
    image: eezystore,
    demoUrl: 'https://eezy-store.vercel.app/',
    codeUrl: gh('Eezy-Store'),
  },
  {
    title: 'Delta-TMS',
    category: 'IoT',
    summary:
      'Monitors, protects and analyses distribution substations. Sensor readings stream to Google Sheets for analysis, with a voice assistant for alerts.',
    stack: ['Embedded C', 'Sensors', 'IoT', 'Data Analytics'],
    image: deltaTms,
  },
  {
    title: 'Aquatika',
    category: 'IoT',
    summary:
      'A sensor-driven aquaponics system for urban farming that keeps fish and plants in balance automatically.',
    stack: ['IoT', 'Sensors', 'Aquaponics'],
    image: aquatika,
  },
];

export const allProjectsUrl = 'https://github.com/MrFByte?tab=repositories';
