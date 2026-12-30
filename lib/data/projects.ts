// lib/data/projects.ts

import type { Project, ProjectCategory } from '../types';

export const categoryLabels: Record<ProjectCategory, string> = {
  ai: 'AI & LLM',
  ml: 'Machine learning',
  fullstack: 'Full-stack',
  web: 'Web',
};

export const projectsData: Project[] = [
  {
    id: 'timeclip-ai',
    title: 'TimeClipAI',
    subtitle: 'Real-time action localization in video',
    description:
      'Upload a video and get back what happens and when: every action with a class, a start, an end and a confidence score.',
    overview:
      'A deep learning framework for online temporal action localization. It classifies actions and marks where they start and end in full-length video, using Anchor Transformers on top of pre-trained I3D features.',
    context: 'Undergraduate thesis, supervised by Dr. Shafin Rahman',
    features: [
      'Classifies actions and segments them in time, in full-length video',
      'Supports the EGTEA, EPIC-Kitchens-100, THUMOS’14 and CricShot10 datasets',
      'Uses pre-trained I3D features for efficient training and testing',
      'Refines action boundaries with an Offset Scoring Network (OSN)',
      'Reaches state-of-the-art performance and generalizes across datasets',
      'Optimized for both accuracy and inference speed',
    ],
    technologies: ['Python', 'PyTorch', 'Anchor Transformers', 'I3D features'],
    category: 'ml',
    github: 'https://github.com/sazzadadib/CSE499-TimeClip_AI',
    approach: [
      {
        problem: 'Finding where an action starts and ends in real time, without seeing the frames that come next.',
        response: 'An Offset Scoring Network refines the boundary predictions online, frame by frame.',
      },
      {
        problem: 'Keeping inference fast without giving up localization accuracy.',
        response: 'Pre-trained I3D features combined with Anchor Transformers capture temporal context efficiently.',
      },
      {
        problem: 'Datasets differ widely in action length and camera setup, from egocentric to third-person.',
        response: 'Benchmarked on EGTEA, EPIC-Kitchens-100, THUMOS’14 and CricShot10 to check that results hold across domains.',
      },
    ],
    featured: true,
  },
  {
    id: 'ai-doctor-assistant',
    title: 'AI Doctor Assistant',
    subtitle: 'Medical consultations by voice',
    description:
      'Describe your symptoms out loud to an AI doctor and leave with a structured medical report.',
    overview:
      'A SaaS web application for medical consultations by voice. An AI doctor holds a natural conversation with the patient, analyses the symptoms, and writes the session up as a structured report.',
    features: [
      'Analyses symptoms with an LLM during a natural doctor–patient conversation, and suggests a suitable specialist',
      'Understands speech in real time with the VAPI voice assistant and OpenRouter models',
      'Writes the medical report automatically: symptoms, prescriptions, advice and summary',
      'Ships as a complete product, with dashboards, doctor listings, pricing and health tips',
      'Signs users in securely with Clerk',
      'Stores everything in Neon PostgreSQL through Drizzle ORM',
    ],
    technologies: ['Next.js', 'TypeScript', 'VAPI', 'OpenRouter', 'Clerk', 'PostgreSQL', 'Drizzle ORM'],
    category: 'ai',
    github: 'https://github.com/sazzadadib/AI-Doctor-Agent',
    demo: 'https://aidocassistant.vercel.app',
    approach: [
      {
        problem: 'Voice conversations have to be fast and natural enough to feel human rather than robotic.',
        response: 'Connected the VAPI voice assistant to OpenRouter models for sub-second replies and natural turn-taking.',
      },
      {
        problem: 'Free-form dialogue has to become a consistent, clinically useful report.',
        response: 'Designed prompt templates that reliably pull out symptoms, prescriptions and a summary.',
      },
      {
        problem: 'Voice, language model, sign-in and database all have to work as one real-time flow.',
        response: 'Used Clerk for authentication and Drizzle ORM over Neon PostgreSQL, so the data layer stays simple and type-safe.',
      },
    ],
    featured: true,
  },
  {
    id: 'shobdotori',
    title: 'SHOBDOTORI',
    subtitle: 'Regional to standard Bangla speech recognition',
    description:
      'Speak in one of twenty regional dialects and read it back in standard Bangla. The name means “vessel of words”.',
    overview:
      'A speech recognition system that transcribes regional Bangladeshi dialects into standard Bangla. It combines transformer-based speech models with phoneme alignment, audio augmentation and n-gram post-processing.',
    context: 'Built by team BitwiseMind for AI Fication 2025, Televerse 1.0, CUET',
    features: [
      'Transcribes 20 regional Bangladeshi dialects into standard Bangla',
      'Trained on a curated dataset of more than 3,800 audio samples',
      'Fine-tunes two transformer speech models, Whisper and Wav2Vec2',
      'Uses phoneme alignment and audio augmentation for robust learning',
      'Adds n-gram KenLM post-processing for fluent, correct sentences',
      'Evaluated with Normalized Levenshtein Similarity (NLS)',
    ],
    technologies: ['Python', 'PyTorch', 'Whisper', 'Wav2Vec2', 'KenLM'],
    category: 'ai',
    github: 'https://github.com/sazzadadib/shobdotori-bangla-dialect-ai-televerse',
    approach: [
      {
        problem: 'Regional Bangla dialects have very little digitized speech to train on.',
        response: 'Curated and augmented a dataset of more than 3,800 audio samples across 20 dialects.',
      },
      {
        problem: 'Dialects differ from standard Bangla at the level of single phonemes, which causes frequent errors.',
        response: 'Fine-tuned Whisper and Wav2Vec2 with phoneme alignment, so transcription is aware of the dialect.',
      },
      {
        problem: 'Transcripts need to read fluently and still be linguistically accurate.',
        response: 'Added an n-gram KenLM pass that smooths the output into standard Bangla.',
      },
    ],
    results: [
      { value: '7th', label: 'overall in the national final' },
      { value: '4th', label: 'in the private online round' },
      { value: '20', label: 'regional dialects covered' },
    ],
    featured: true,
  },
  {
    id: 'deshiplate-ai',
    title: 'DeshiPlate AI',
    subtitle: 'Bangladeshi food recognition',
    description:
      'Photograph a plate of food and learn which Bangladeshi dish it is, what is in it, and whether it suits you.',
    overview:
      'A food recognition platform for traditional Bangladeshi cuisine. It identifies 33 dishes from a photo, then gives nutritional information and health recommendations matched to the person eating.',
    features: [
      'Recognizes 33 traditional Bangladeshi dishes from a photo',
      'Trained on a custom dataset, collected and labelled for this project',
      'Reaches 89.76% accuracy with a NextViT model',
      'Classifies uploaded images in real time',
      'Recommends nutrition based on the recognized dish',
      'Adapts health suggestions to each food item',
      'Runs on Neon PostgreSQL and Drizzle ORM, with a responsive interface',
    ],
    technologies: ['Next.js', 'TypeScript', 'PyTorch', 'NextViT', 'OpenRouter', 'PostgreSQL', 'Drizzle ORM'],
    category: 'ai',
    github: 'https://github.com/sazzadadib/DeshiPlate-AI',
    demo: 'https://deshiplateai.vercel.app',
    approach: [
      {
        problem: 'No labelled dataset of Bangladeshi dishes existed.',
        response: 'Collected and labelled one from scratch: 33 traditional dishes, in many different presentations.',
      },
      {
        problem: 'Similar dishes, such as two different curries, are hard for a light model to tell apart.',
        response: 'Adopted the NextViT architecture and tuned it for accuracy against speed, reaching 89.76%.',
      },
      {
        problem: 'Recognition has to feel instant without a heavy backend.',
        response: 'Paired the classifier with a light Next.js and PostgreSQL stack that looks up nutrition right after inference.',
      },
    ],
    results: [
      { value: '89.76%', label: 'classification accuracy' },
      { value: '33', label: 'traditional dishes recognized' },
    ],
    featured: true,
  },
  {
    id: 'interviewbd',
    title: 'InterviewBD',
    subtitle: 'Interview questions, shared by people who were asked them',
    description:
      'A community platform where professionals share real interview questions, organized by field and category.',
    overview:
      'An interview preparation platform built around a community. Professionals share authentic interview experiences, and job seekers prepare with field-specific questions, verified contributors and collaborative learning.',
    features: [
      'Organizes content by field, category and question',
      'Verifies profiles and awards badges, so credible contributors stand out',
      'Has real-time messaging with online status and activity tracking',
      'Separates admin, moderator and user permissions',
      'Offers search, filtering, likes and bookmarks',
      'Gives moderators reporting tools and an analytics dashboard',
      'Signs users in with JWT and verified email addresses',
    ],
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'JWT', 'Nodemailer', 'Tailwind CSS'],
    category: 'fullstack',
    github: 'https://github.com/sazzadadib/InterviewBD-Platform',
    githubPrivate: true,
    demo: 'https://interviewbd.vercel.app',
    approach: [
      {
        problem: 'Anyone can contribute, which invites low-quality and unverified content.',
        response: 'Built profile verification and a badge system that make credible contributors easy to spot.',
      },
      {
        problem: 'Admins, moderators and regular users all need different permissions.',
        response: 'Created a three-tier role system with scoped moderation tools and analytics.',
      },
      {
        problem: 'Messaging and moderation have to work without over-engineering the stack.',
        response: 'Kept to JWT authentication, verified email, and PostgreSQL with Drizzle ORM as one simple data layer.',
      },
    ],
    featured: true,
  },
  {
    id: 'english-learning-platform',
    title: 'Daily English Vocabulary',
    subtitle: 'A new AI-written test every day',
    description:
      'Generates a fresh vocabulary test each day and keeps every learner moving forward in order.',
    overview:
      'An English learning platform that uses Google Gemini to write a new vocabulary test every day. Learners follow a sequential path, track their scores and build a personal list of saved words.',
    features: [
      'Writes daily vocabulary tests with Google Gemini 3.0 Flash',
      'Opens tests in sequence, starting from each learner’s registration date',
      'Tracks progress with score history and analytics',
      'Saves words, with search and personal notes',
      'Signs users in with JWT and hashed passwords',
      'Publishes each test automatically with Vercel Cron Jobs',
    ],
    technologies: [
      'Next.js',
      'TypeScript',
      'Google Gemini',
      'PostgreSQL',
      'Drizzle ORM',
      'JWT',
      'Tailwind CSS',
      'Vercel Cron',
    ],
    category: 'ai',
    github: 'https://github.com/sazzadadib/Daily-Test',
    githubPrivate: true,
    demo: 'https://dailyengtest.vercel.app',
    approach: [
      {
        problem: 'Every test has to sit at the right difficulty and avoid repeating itself.',
        response: 'Used Google Gemini 3.0 Flash to write a fresh test each day.',
      },
      {
        problem: 'Learners should follow a sequence and not skip ahead.',
        response: 'Tied access to the registration date, so everyone moves through their own curriculum in order.',
      },
      {
        problem: 'New content has to appear daily without anyone stepping in.',
        response: 'Automated generation with Vercel Cron Jobs, with progress stored in Neon PostgreSQL.',
      },
    ],
    featured: true,
  },
  {
    id: 'educational-chatbot',
    title: 'Educational Chatbot',
    subtitle: 'Physics questions, answered offline',
    description:
      'A small language model that answers physics questions from a curated knowledge base, on modest hardware and without the internet.',
    overview:
      'An educational chatbot for communities with limited connectivity. It pairs a small language model with retrieval-augmented generation, so it can answer physics questions accurately on a local machine, without an internet connection.',
    context: 'Team project',
    features: [
      'Runs a small language model that is light enough for modest devices',
      'Works offline, for places with limited internet access',
      'Grounds every answer in a physics knowledge base with retrieval-augmented generation',
      'Reaches 75% accuracy on 4,000 questions, evaluated with RAGChecker',
      'Comes with a simple web interface',
    ],
    technologies: ['Python', 'FastAPI', 'LangChain', 'Ollama', 'FAISS', 'Next.js'],
    category: 'ai',
    github: 'https://github.com/CSE299-LLM-CHATBOT/physics_chat_bot',
    approach: [
      {
        problem: 'The chatbot has to run on limited hardware, often without a connection.',
        response: 'Chose a small language model that runs on the device itself.',
      },
      {
        problem: 'A small model still has to give accurate, grounded answers.',
        response: 'Used retrieval-augmented generation over a curated physics knowledge base.',
      },
      {
        problem: 'Answer quality had to be measured without a large evaluation team.',
        response: 'Evaluated it with the RAGChecker framework: 75% accuracy on a 4,000-question set.',
      },
    ],
    results: [
      { value: '75%', label: 'accuracy, measured with RAGChecker' },
      { value: '4,000', label: 'questions in the evaluation set' },
    ],
    featured: true,
  },
  {
    id: 'road-accident-analysis',
    title: 'Road Accident Analysis',
    subtitle: 'Predicting injury severity',
    description:
      'Compares five machine learning models that predict patient status and injury type from accident records.',
    overview:
      'A machine learning pipeline that predicts patient status and injury type from road accident data, to support faster and better-informed emergency response.',
    features: [
      'Predicts both patient status and injury type',
      'Compares Logistic Regression, Decision Tree, SVM, XGBoost and Random Forest',
      'Reaches 99.1% accuracy on patient status',
      'Reaches 89% accuracy on injury type',
      'Includes a full preprocessing and feature engineering pipeline',
      'Draws out insights for emergency response strategy',
    ],
    technologies: ['Python', 'Scikit-learn', 'XGBoost', 'Pandas', 'NumPy'],
    category: 'ml',
    github: 'https://github.com/B-I-T-W-I-S-E-M-I-N-D-S/Apply-Data-PreProcessing',
    approach: [
      {
        problem: 'Real accident reports are messy, and useful features are hard to extract.',
        response: 'Built a thorough preprocessing and feature engineering pipeline before any modelling.',
      },
      {
        problem: 'Several algorithms could fit, and any of them could overfit.',
        response: 'Compared five models and picked the best performer for each task.',
      },
      {
        problem: 'Severe and minor injuries are highly imbalanced, which skewed early models.',
        response: 'Careful tuning and validation brought accuracy to 99.1% for patient status and 89% for injury type.',
      },
    ],
    results: [
      { value: '99.1%', label: 'accuracy on patient status' },
      { value: '89%', label: 'accuracy on injury type' },
    ],
    featured: false,
  },
  {
    id: 'movie-reservation',
    title: 'Movie Reservation',
    subtitle: 'Cinema seat booking, built in sprints',
    description: 'Browse films, pick seats and book them. Built by a team of five with Agile Scrum.',
    overview:
      'A full-stack cinema booking application, built by a five-member team following Agile Scrum, with documentation and testing as part of the process.',
    context: 'Team of five, working in Scrum sprints',
    features: [
      'Covers the whole booking flow, from browsing films to choosing seats and paying',
      'Separates frontend and backend with an MVC structure',
      'Connects them through a RESTful API',
      'Documented throughout with JSDoc',
      'Tested with Jest unit and integration tests',
      'Planned in sprints with retrospectives, using Git and Trello',
    ],
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Jest', 'Postman', 'JSDoc', 'Trello'],
    category: 'fullstack',
    github: 'https://github.com/sazzadadib/BookMySeats-A-cinema-seat-booking-system',
    githubPrivate: true,
    approach: [
      {
        problem: 'Five people had to work as one team, with little previous experience of doing so.',
        response: 'Used sprint planning and retrospectives to keep scope and priorities aligned from week to week.',
      },
      {
        problem: 'Frontend and backend had to stay in step.',
        response: 'Adopted MVC with a RESTful API, so each side could be built independently.',
      },
      {
        problem: 'Code quality had to hold up across contributors.',
        response: 'Required JSDoc documentation and Jest unit and integration tests.',
      },
    ],
    featured: false,
  },
  {
    id: 'viper-travel',
    title: 'Viper Travel',
    subtitle: 'Bus, train, plane and hotel booking',
    description: 'A travel booking site on PHP and MySQL, with accounts, search and booking history.',
    overview:
      'A travel management system that covers buses, trains, planes and hotels. It is written in PHP on a MySQL database, with raw SQL and no ORM.',
    features: [
      'Books buses, trains, planes and hotels in one place',
      'Manages all data through SQL-based CRUD operations',
      'Handles user accounts and sessions',
      'Searches and filters destinations',
      'Keeps a booking history that can be managed',
      'Adapts to mobile and desktop screens',
    ],
    technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML and CSS'],
    category: 'web',
    github: 'https://github.com/sazzadadib/Viper_Travels',
    approach: [
      {
        problem: 'Complex booking logic needs reliable data, with raw SQL and no ORM to help.',
        response: 'Designed normalized SQL schemas with dedicated CRUD APIs for bookings.',
      },
      {
        problem: 'Authentication had to be secure, and written from scratch in PHP.',
        response: 'Implemented server-side sessions with input validation.',
      },
      {
        problem: 'It had to work across phones and desktops without a component framework.',
        response: 'Used responsive CSS layouts and progressive enhancement.',
      },
    ],
    featured: false,
  },
];

export const getProject = (id: string) => projectsData.find((project) => project.id === id);
