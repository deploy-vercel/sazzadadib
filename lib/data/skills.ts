// lib/data/skills.ts
// The index on the Skills page is built from these lists. References are looked up in the
// `technologies` of every project and role, so a new project shows up in the index by itself.

import type { SkillCategory } from '../types';

export const skillsData: SkillCategory[] = [
  {
    id: 'languages',
    category: 'Programming languages',
    skills: [
      { name: 'Python', also: ['z-pruner-2025'] },
      { name: 'TypeScript' },
      { name: 'JavaScript', also: ['movie-reservation'] },
      { name: 'PHP' },
      { name: 'C/C++' },
      { name: 'Java' },
    ],
  },
  {
    id: 'machine-learning',
    category: 'Machine learning',
    skills: [
      { name: 'PyTorch', also: ['bangla-whisperdiar-2026'] },
      { name: 'Scikit-learn' },
      { name: 'Hugging Face Transformers', match: ['Hugging Face'] },
      { name: 'Vision Transformers', match: ['NextViT'] },
      { name: 'Model pruning', match: ['LLM pruning'], also: ['z-pruner-2025'] },
      { name: 'Feature engineering', also: ['road-accident-analysis'] },
    ],
  },
  {
    id: 'language-models',
    category: 'Language models',
    skills: [
      { name: 'Retrieval-augmented generation', also: ['educational-chatbot'] },
      { name: 'Prompt engineering', also: ['ai-doctor-assistant'] },
      { name: 'LLM and SLM fine-tuning' },
      { name: 'LangChain' },
      { name: 'LlamaIndex' },
      { name: 'Ollama' },
      { name: 'Natural language processing' },
    ],
  },
  {
    id: 'speech-and-vision',
    category: 'Speech and vision',
    skills: [
      {
        name: 'Speech recognition',
        match: ['Whisper', 'Wav2Vec2', 'Speech-to-text'],
        also: ['bangla-whisperdiar-2026', 'reg2bangla-2026'],
      },
      { name: 'Speaker diarization', also: ['bangla-whisperdiar-2026'] },
      { name: 'KenLM', also: ['reg2bangla-2026'] },
      {
        name: 'Temporal action localization',
        also: ['timeclip-ai', 'dugo-2026'],
      },
      { name: 'Video understanding', also: ['timeclip-ai', 'dugo-2026'] },
      { name: 'Image classification', also: ['deshiplate-ai'] },
    ],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    skills: [{ name: 'React' }, { name: 'Next.js' }, { name: 'Tailwind CSS' }],
  },
  {
    id: 'backend',
    category: 'Backend',
    skills: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'FastAPI' },
      { name: 'Flask' },
      { name: 'REST APIs', also: ['movie-reservation'] },
      { name: 'Clerk' },
      { name: 'JWT authentication', match: ['JWT'] },
    ],
  },
  {
    id: 'data',
    category: 'Databases and data',
    skills: [
      { name: 'PostgreSQL' },
      { name: 'MySQL' },
      { name: 'MongoDB' },
      { name: 'Drizzle ORM' },
      { name: 'Pandas' },
      { name: 'NumPy' },
      { name: 'Matplotlib' },
      { name: 'Seaborn' },
    ],
  },
  {
    id: 'tools',
    category: 'Tools and practice',
    skills: [
      { name: 'Git and GitHub', also: ['movie-reservation'] },
      { name: 'Docker' },
      { name: 'Vercel', match: ['Vercel Cron'], also: ['ai-doctor-assistant', 'deshiplate-ai', 'interviewbd'] },
      { name: 'Jest' },
      { name: 'Postman' },
      { name: 'JSDoc' },
      { name: 'Trello' },
      { name: 'Agile and Scrum', also: ['movie-reservation'] },
      { name: 'MVC architecture', also: ['movie-reservation'] },
      { name: 'Technical writing' },
    ],
  },
];

/** Core stack, named on the home page */
export const coreStack = [
  'Python',
  'PyTorch',
  'LLMs',
  'RAG',
  'LangChain',
  'TypeScript',
  'Next.js',
  'PostgreSQL',
];
