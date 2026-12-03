export const categories = ['All', 'AI', 'Full Stack', 'IoT'] as const;
export type Category = Exclude<(typeof categories)[number], 'All'>;

export interface Project {
  title: string;
  category: Category;
  summary: string;
  stack: string[];
  /** Remote screenshot (i.postimg.cc). Omit to show the patterned placeholder. */
  image?: string;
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
    image: 'https://i.postimg.cc/VkVFdSJ0/DBurst-AI-Frontend-Builder.png',
    demoUrl: 'https://dburst-ui-generator.vercel.app',
    codeUrl: gh('dburst-UI-generator'),
  },
  {
    title: 'StudyZed',
    category: 'Full Stack',
    summary:
      'A tutoring platform built as microservices: users, sessions, payments, notifications and video, connected by Kafka events and deployed on Kubernetes on GCP.',
    stack: ['Django', 'Kafka', 'Kubernetes', 'Stripe', 'React'],
    image:
      'https://i.postimg.cc/vBgbL9hc/Colorful-Modern-Illustrated-Learning-and-Technology-School-Project-Education-Presentation.png',
    demoUrl: 'https://frontend-study-zed.vercel.app',
    codeUrl: gh('StudyZed-Backend'),
  },
  {
    title: 'GitGauge',
    category: 'AI',
    summary:
      'Screens candidates from their GitHub profiles. Scores skills 1 to 5 with evidence, runs jobs in the background, and validates every LLM report with Pydantic.',
    stack: ['FastAPI', 'Groq', 'Gemini', 'Redis', 'PostgreSQL'],
    image: 'https://i.postimg.cc/k4L7YvYG/git-gauge.png',
    demoUrl: 'https://gitgauge.onrender.com/',
    codeUrl: gh('GitGauge'),
  },
  {
    title: 'SportsMaxx',
    category: 'Full Stack',
    summary:
      'A sports-gear store with Razorpay payments and refunds, coupons, an admin dashboard and PDF and Excel reports, deployed with Docker and Nginx on AWS EC2.',
    stack: ['Django', 'PostgreSQL', 'Razorpay', 'Docker', 'AWS'],
    image: 'https://i.postimg.cc/DyQqrpx4/sportsmaxx.png',
    codeUrl: gh('Sportsmaxx-Dockerized'),
  },
  {
    title: 'CoCooking',
    category: 'AI',
    summary:
      'A cooking assistant for beginners. Tell it what is in your kitchen and it walks you through a meal step by step.',
    stack: ['React', 'Supabase', 'Gemini', 'Groq'],
    image: 'https://i.postimg.cc/s2B9CVDH/cocooking-cooking-assistent.png',
    demoUrl: 'https://co-cooking-react-repo.vercel.app',
    codeUrl: gh('co-cooking---React-Repo'),
  },
  {
    title: 'LetsChatBuddy',
    category: 'Full Stack',
    summary:
      'Connect, express interest, and chat in real time once the interest is accepted. WebSockets on Django Channels with Redis.',
    stack: ['React', 'Django', 'WebSocket', 'Redis'],
    image: 'https://i.postimg.cc/nrBS0sJn/Screenshot-From-2025-06-21-15-13-00.png',
    demoUrl: 'https://lets-chat-buddy.vercel.app/',
    codeUrl: gh('LetsChatBuddy'),
  },
  {
    title: 'EezyStore',
    category: 'Full Stack',
    summary: 'An online store template anyone can clone and configure for their own shop.',
    stack: ['React', 'Tailwind', 'Django', 'JWT'],
    image: 'https://i.postimg.cc/L8T7cZZX/Screenshot-From-2025-06-21-15-11-42.png',
    demoUrl: 'https://eezy-store.vercel.app/',
    codeUrl: gh('Eezy-Store'),
  },
  {
    title: 'Delta-TMS',
    category: 'IoT',
    summary:
      'Monitors, protects and analyses distribution substations. Sensor readings stream to Google Sheets for analysis, with a voice assistant for alerts.',
    stack: ['Embedded C', 'Sensors', 'IoT', 'Data Analytics'],
    image: 'https://i.postimg.cc/MTspH4Bk/photo-2025-06-21-13-54-14.jpg',
  },
  {
    title: 'Aquatika',
    category: 'IoT',
    summary:
      'A sensor-driven aquaponics system for urban farming that keeps fish and plants in balance automatically.',
    stack: ['IoT', 'Sensors', 'Aquaponics'],
    image: 'https://i.postimg.cc/RZQ9qyrP/aquatikka.png',
  },
];

export const allProjectsUrl = 'https://github.com/MrFByte?tab=repositories';
