// lib/groq.ts

import { Groq } from 'groq-sdk';

// Like lib/resend.ts: the constructor throws without a key, which would break the build.
// The chat route checks for a real key before it calls anything.
export const groq = new Groq({ apiKey: process.env.GROQ_API_KEY || 'missing' });
