export interface Chapter {
  year: string;
  short: string;
  title: string;
  place: string;
  body: string;
  tags: string[];
}

/** Newest first: the page opens on where I am now and steps back to where it began. */
export const journey: Chapter[] = [
  {
    year: '2026',
    short: '26',
    title: 'Building with AI',
    place: 'AI products · Freelance PM',
    body: 'Now I build LLM features people can trust: NurQ for clinical intake, D-Burst for UI generation, GitGauge for candidate screening. I also led a sports-tech team from requirements to phased demos.',
    tags: ['FastAPI', 'Groq · Gemini', 'Pydantic', 'RAG'],
  },
  {
    year: '2025',
    short: '25',
    title: 'Full Stack Developer',
    place: 'Backend Developer · Enrols',
    body: 'Shipping real products: course-discovery APIs at Enrols, faster queries and fixed critical flows. On the side, StudyZed grew into a Kafka-connected microservices platform on Kubernetes.',
    tags: ['DRF', 'Kafka', 'Docker', 'Kubernetes'],
  },
  {
    year: '2024',
    short: '24',
    title: 'Self-Taught Developer',
    place: 'Self-learning · Docs, courses & side projects',
    body: 'I went all in on software on my own: data structures, Python and Django, then React. No classroom, just documentation, open source and building small projects end to end until the pieces clicked.',
    tags: ['Python', 'Django', 'PostgreSQL', 'React'],
  },
  {
    year: '2023',
    short: '23',
    title: 'Guest Teacher',
    place: 'Demonstrator · SSM Polytechnic, Tirur',
    body: 'I led the Fundamentals of EEE lab and mentored students on their projects. Explaining things simply is how I learned to understand them properly.',
    tags: ['Teaching', 'Lab Lead', 'Mentoring'],
  },
  {
    year: '2022',
    short: '22',
    title: 'IoT Builder',
    place: 'Diploma in EEE · SSM Polytechnic',
    body: 'It started with circuits. For my diploma I built Delta-TMS, an IoT system that monitors, protects and analyses distribution substations. Hardware and code turned out to be one problem, not two.',
    tags: ['Embedded C', 'ESP32', 'Sensors', 'Power Systems'],
  },
];
