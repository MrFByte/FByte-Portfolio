export interface Post {
  title: string;
  url: string;
  date: string;
  /** ISO date for <time datetime>. */
  iso: string;
  readTime: string;
  excerpt: string;
}

export const posts: Post[] = [
  {
    title: 'The right algorithm for an auto-scheduler',
    url: 'https://medium.com/@farhanmn/the-right-algorithm-for-an-auto-scheduler-0b21a32720f9',
    date: 'Oct 22, 2025',
    iso: '2025-10-22',
    readTime: '5 min read',
    excerpt:
      'When you build scheduling software, picking the right algorithm for your constraints matters more than the plan itself.',
  },
  {
    title: 'Database normalization, simply explained',
    url: 'https://medium.com/@farhanmn/part-1-understanding-database-74263ec60f0c',
    date: 'Jul 9, 2025',
    iso: '2025-07-09',
    readTime: '5 min read',
    excerpt: 'Normal forms in plain terms, with practical examples you can map onto your own tables.',
  },
  {
    title: 'Understand how merge sort works',
    url: 'https://medium.com/@mrlionbyte/simply-merge-sort-b767bf1cb33b',
    date: 'May 9, 2025',
    iso: '2025-05-09',
    readTime: '2 min read',
    excerpt: 'Split, sort, merge. A short walkthrough of the divide-and-conquer idea behind merge sort.',
  },
];

export const allPostsUrl = 'https://medium.com/@farhanmn';

/** Marquee strip. Rendered twice so the loop is seamless. */
export const skills = [
  'Python',
  'Django',
  'FastAPI',
  'React',
  'Next.js',
  'PostgreSQL',
  'Redis',
  'Kafka',
  'Docker',
  'Kubernetes',
  'LLMs',
  'Pydantic',
  'RAG',
  'IoT',
];
