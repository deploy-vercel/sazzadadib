// lib/data/experience.ts

import type { Experience } from '../types';

export const experienceData: Experience[] = [
  {
    id: 'robot-bulls',
    role: 'AI Researcher & Developer',
    organization: 'Robot Bulls',
    shortName: 'Robot Bulls',
    type: 'industry',
    location: 'Switzerland, remote',
    start: '2026-03',
    summary:
      'I own the research and the development of a real-time talking head: a conversational AI with a live, responsive face that people can speak with naturally, face to face.',
    highlights: [
      'Researching and building the talking-head system end to end, from first prototype to implementation',
      'Designing low-latency streaming pipelines for natural speech-to-speech conversation',
      'Integrating conversational language models with synchronized facial animation',
      'Investigating multimodal representation learning for realistic facial movement driven by speech',
      'Tuning models and systems so that conversation stays fluid under real-time constraints',
    ],
    technologies: [
      'Python',
      'Real-time streaming',
      'LLMs',
      'Speech-to-text',
      'Text-to-speech',
      'WebRTC',
      'Computer vision',
    ],
  },
  {
    id: 'milab',
    role: 'Research Assistant',
    organization: 'Machine Intelligence Lab (MILAB), North South University',
    shortName: 'MILAB',
    type: 'research',
    location: 'Dhaka, Bangladesh',
    start: '2025-04',
    summary:
      'Applied machine learning research on two fronts: running large language models efficiently, and understanding video while it is still playing.',
    highlights: [
      'Co-authored DUGO, a dual-scale Gaussian memory framework for online temporal action localization, accepted at IEEE BigData 2026',
      'Co-authored Z-Pruner, a post-training pruning method for large language models, accepted at IEEE AICCSA 2025',
      'Developed TimeClipAI, a real-time action localization framework with state-of-the-art benchmark results',
      'Implementing and benchmarking deep learning models in PyTorch',
      'Reading, reproducing and extending state-of-the-art papers',
      'Working with faculty and co-authors across research labs',
    ],
    technologies: [
      'PyTorch',
      'Transformers',
      'LLM pruning',
      'Temporal action localization',
      'Computer vision',
      'Hugging Face',
    ],
  },
];
