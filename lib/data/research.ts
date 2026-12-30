// lib/data/research.ts
// The four lines of work that the papers, projects and roles belong to.

import type { ResearchThread } from '../types';

export const researchThreads: ResearchThread[] = [
  {
    id: 'video',
    name: 'Online video understanding',
    question: 'Can a model tell when an action starts and ends while the video is still playing?',
    description:
      'Temporal action localization in streaming video, with transformer-based architectures that work without access to future frames.',
    projectIds: ['timeclip-ai'],
    experienceIds: ['milab'],
  },
  {
    id: 'efficiency',
    name: 'Efficient language models',
    question: 'How much of a large model can you take away without training it again?',
    description:
      'Pruning and quantization that cut computational cost while preserving performance, and small language models for devices at the edge.',
    projectIds: ['educational-chatbot'],
    experienceIds: ['milab'],
  },
  {
    id: 'speech',
    name: 'Bangla speech',
    question: 'Can speech recognition follow twenty regional dialects, and tell who is speaking?',
    description:
      'Fine-tuning speech models for long recordings, regional dialects and several speakers in a language with little labelled data.',
    projectIds: ['shobdotori'],
    experienceIds: [],
  },
  {
    id: 'conversation',
    name: 'Real-time conversational AI',
    question: 'What does it take to talk with an AI face to face?',
    description:
      'Low-latency streaming pipelines that join speech, language models and facial animation into one conversation.',
    projectIds: ['ai-doctor-assistant'],
    experienceIds: ['robot-bulls'],
  },
];

/** Topics as listed on the CV and Google Scholar profile */
export const researchTopics = [
  'Temporal action localization in videos',
  'Efficient LLM deployment (pruning, quantization)',
  'Retrieval-augmented generation systems',
  'Small language models for edge AI',
  'Speech-driven multimodal AI',
  'AI-integrated web interfaces',
  'Cloud-ready ML pipelines',
];

/** Institutions of co-authors, as printed on the papers */
export const collaboratingInstitutions = [
  { name: 'North South University', country: 'Bangladesh' },
  { name: 'Edith Cowan University', country: 'Australia' },
  { name: 'The University of Western Australia', country: 'Australia' },
  { name: 'Curtin University', country: 'Australia' },
  { name: 'University of New South Wales', country: 'Australia' },
  { name: 'University of Doha for Science and Technology', country: 'Qatar' },
];
