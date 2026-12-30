// lib/data/projectMedia.ts
// How each project's screenshots are presented. Everything here is optional: images are
// discovered from public/projects/<id>, and any file without a caption still shows up.

export interface CoverFocus {
  x: number;
  y: number;
  zoom: number;
}

interface ProjectMedia {
  /** File used on listing pages; defaults to the first image in the folder */
  cover?: string;
  /** What the cover crop closes in on: a point in the image, in percent, and how far to zoom */
  coverFocus?: CoverFocus;
  /** Describes each screenshot; doubles as its alt text */
  captions?: Record<string, string>;
}

export const projectMedia: Record<string, ProjectMedia> = {
  'timeclip-ai': {
    cover: 'demo-3.png',
    coverFocus: { x: 0, y: 96, zoom: 1.45 },
    captions: {
      'demo-1.png': 'Landing page with the line “Know what happens. When it happens.”',
      'demo-2.png': 'A cooking video loaded and ready to send to the model',
      'demo-3.png': 'Predicted actions on a timeline, each with a start, an end and a confidence score',
    },
  },
  'ai-doctor-assistant': {
    cover: 'demo-5.png',
    coverFocus: { x: 50, y: 38, zoom: 1.5 },
    captions: {
      'demo-1.png': 'Landing page',
      'demo-2.png': 'Choosing a specialist',
      'demo-3.png': 'The patient dashboard',
      'demo-4.png': 'Describing symptoms before a consultation',
      'demo-5.png': 'A live voice consultation, transcribed as it happens',
      'demo-6.png': 'Daily health tips',
      'demo-7.png': 'Pricing plans',
      'demo-8.png': 'Contact page',
    },
  },
  shobdotori: {
    captions: {
      'demo-1.png': 'Cover of the technical report for the Televerse AI Hackathon, November 2025',
      'demo-2.png': 'Problem, solution and model pipeline from the technical report',
      'demo-3.png': 'The twenty regional dialects in the dataset',
      'demo-4.png': 'Training results and pipeline from the technical report',
    },
  },
  'deshiplate-ai': {
    cover: 'demo-2.png',
    coverFocus: { x: 50, y: 96, zoom: 1.35 },
    captions: {
      'demo-1.png': 'Landing page',
      'demo-2.png': 'A photo of biriyani, recognized with 71.3% confidence',
      'demo-3.png': 'Nutrition analysis with a recommendation to eat in moderation',
      'demo-4.png': 'A profile with daily goals and nutrition progress',
    },
  },
  interviewbd: {
    cover: 'demo-2.png',
    coverFocus: { x: 50, y: 80, zoom: 1.15 },
    captions: {
      'demo-1.png': 'Landing page',
      'demo-2.png': 'Browsing interview questions by field',
      'demo-3.png': 'A contributor profile with a verification badge',
      'demo-4.png': 'The community network, with admins, moderators and users',
      'demo-5.png': 'Direct messages between members',
      'demo-6.png': 'The admin dashboard',
    },
  },
  'english-learning-platform': {
    coverFocus: { x: 50, y: 14, zoom: 1.3 },
    captions: {
      'demo-1.png': 'Landing page',
    },
  },
  'educational-chatbot': {
    cover: 'demo-3.png',
    coverFocus: { x: 50, y: 78, zoom: 1.4 },
    captions: {
      'demo-1.png': 'Landing page',
      'demo-2.png': 'An empty chat, ready for a question',
      'demo-3.png': 'Physics questions and the chatbot’s answers',
    },
  },
  'road-accident-analysis': {
    captions: {
      'demo-1.png': 'Overview graphic of the pipeline and its two accuracy results',
    },
  },
  'movie-reservation': {
    cover: 'demo-4.png',
    coverFocus: { x: 50, y: 66, zoom: 1.2 },
    captions: {
      'demo-1.png': 'Landing page with search',
      'demo-2.png': 'Browsing films by genre',
      'demo-3.png': 'A film page with ratings and reviews',
      'demo-4.png': 'Choosing a date, a showtime and a seat',
      'demo-5.png': 'The payment form',
    },
  },
  'viper-travel': {
    cover: 'demo-3.jpg',
    coverFocus: { x: 50, y: 36, zoom: 1.12 },
    captions: {
      'demo-1.jpg': 'Landing page with trip search',
      'demo-2.jpg': 'Available buses',
      'demo-3.jpg': 'Hotels by district',
      'demo-4.jpg': 'Room types and prices',
      'demo-5.jpg': 'A booking, ready to print',
    },
  },
};
