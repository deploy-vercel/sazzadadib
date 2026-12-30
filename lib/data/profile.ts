// lib/data/profile.ts

import type { Education, Principle, Profile, Reference } from '../types';

export const profileData: Profile = {
  name: 'MD. Sazzad Hossain Adib',
  title: 'AI Engineer & Researcher',
  email: 'sazzad.adib@northsouth.edu',
  location: 'Uttara, Dhaka-1230, Bangladesh',
  linkedin: 'https://linkedin.com/in/sazzadadib',
  github: 'https://github.com/sazzadadib',
  scholar: 'https://scholar.google.com/citations?user=wRk3C-wAAAAJ&hl=en',
  introduction:
    'I move between shipping production AI systems and publishing research on making them efficient. This is the longer story.',
  bio: [
    {
      text: 'I am an AI researcher and developer at Robot Bulls and a research assistant at MILAB, the Machine Intelligence Lab at North South University. I finished my B.Sc. in Computer Science and Engineering there in December 2025, with a CGPA of 3.83 out of 4.00.',
      note: 'Graduated summa cum laude, with a Merit Scholarship for ranking in the top 1% of the class.',
    },
    {
      text: 'My work sits between research and production. At Robot Bulls I research and build a real-time talking head: a conversational AI with a live, responsive face, so that people can speak with it naturally, face to face.',
      note: 'Robot Bulls is based in Switzerland. I work remotely from Dhaka.',
    },
    {
      text: 'At MILAB I co-authored DUGO, a dual-scale Gaussian memory framework for online temporal action localization, and Z-Pruner, a method for pruning large language models after training, without retraining them.',
      note: 'DUGO was accepted at IEEE BigData 2026 and Z-Pruner at IEEE AICCSA 2025.',
    },
    {
      text: 'I am open to research collaborations and AI engineering work. What interests me most is real-time conversational AI, efficient model deployment, and putting large language models to use on real problems.',
    },
  ],
};

export const educationData: Education = {
  id: 'north-south-university',
  institution: 'North South University',
  degree: 'Bachelor of Science',
  field: 'Computer Science and Engineering',
  start: '2021-09',
  end: '2025-12',
  location: 'Dhaka, Bangladesh',
  cgpa: '3.83 / 4.00',
  honours: 'Summa cum laude',
  scholarship: 'Merit Scholarship, top 1% of the class',
  thesis: {
    title: 'TimeClipAI',
    summary: 'A real-time framework for online temporal action localization, using Anchor Transformers and I3D features.',
    supervisor: 'Dr. Shafin Rahman',
    projectId: 'timeclip-ai',
  },
};

export const principles: Principle[] = [
  {
    title: 'Research should reach people.',
    body: 'My research is about closing the gap between new AI methods and practical use. The work I find most valuable moves our understanding forward and also does something useful for society.',
  },
  {
    title: 'Efficiency is a form of access.',
    body: 'I care about making AI accessible and efficient. Pruning language models and building retrieval systems are ways to run capable AI where resources are limited, and to bring it to communities that are usually underserved.',
  },
  {
    title: 'Build it so it lasts.',
    body: 'In engineering I put scalable, maintainable systems first and fit the AI in cleanly. In research I believe in open science and in working across disciplines.',
  },
];

export const goals: Principle[] = [
  {
    title: 'Graduate studies',
    body: 'Advanced research in efficient AI systems and model optimization.',
  },
  {
    title: 'Research with impact',
    body: 'Publishing work that makes AI more accessible and more efficient.',
  },
  {
    title: 'Global collaboration',
    body: 'Working with researchers around the world on AI projects that matter.',
  },
];

/** Kept on file for applications; not shown on the site. */
export const references: Reference[] = [
  {
    name: 'Dr. Shafin Rahman',
    title: 'Associate Professor',
    institution: 'North South University',
    email: 'shafin.rahman@northsouth.edu',
  },
  {
    name: 'Dr. Nabeel Mohammed',
    title: 'Associate Professor',
    institution: 'North South University',
    email: 'nabeel.mohammed@northsouth.edu',
  },
];
