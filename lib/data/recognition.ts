// lib/data/recognition.ts
// Competition results, as listed on the CV.

import type { Recognition } from '../types';

export const recognitionData: Recognition[] = [
  {
    id: 'dl-sprint-4',
    event: 'DL Sprint 4.0, BUET AI Hackathon',
    host: 'Bangladesh University of Engineering and Technology',
    year: 2026,
    result: 'Finalist',
    field: 'out of 192+ teams',
    placements: [
      { value: '2nd', label: 'private online round' },
      { value: '8th', label: 'final' },
    ],
    work: 'Long-form Bangla speech recognition and speaker diarization',
    href: '/publications#bangla-whisperdiar-2026',
  },
  {
    id: 'ai-fication-2025',
    event: 'AI Fication 2025, Televerse 1.0',
    host: 'Chittagong University of Engineering and Technology',
    year: 2025,
    result: 'National finalist',
    placements: [
      { value: '4th', label: 'private online round' },
      { value: '7th', label: 'final' },
    ],
    work: 'Transcribing regional Bangla dialects into standard Bangla',
    href: '/projects/shobdotori',
  },
  {
    id: 'nsu-capstone-2025',
    event: 'NSU Capstone Project Challenge, Innovation Challenge 2025',
    host: 'North South University',
    year: 2025,
    result: 'Finalist',
    field: 'out of 100+ teams',
    placements: [{ value: 'Top 15', label: 'overall' }],
    work: 'Recognized for an impact-driven, innovative project',
  },
];
