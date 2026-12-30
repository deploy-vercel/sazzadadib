// app/api/chat/route.ts
// Answers questions about the site owner's work. A success is a stream of plain text,
// a failure is JSON of the form { error }.

import { NextResponse } from 'next/server';
import { getSystemPrompt } from '@/lib/assistant';
import { siteConfig } from '@/lib/config/site';
import { groq } from '@/lib/groq';

export const maxDuration = 30;

const MAX_QUESTION = 1000;
/** How much of the conversation is sent along, so follow-up questions make sense */
const HISTORY = { turns: 8, length: 2000 };

interface Turn {
  role: 'user' | 'assistant';
  content: string;
}

/** Only keeps what a conversation can contain; anything else in the request is dropped. */
function readHistory(value: unknown): Turn[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (turn): turn is Turn =>
        (turn?.role === 'user' || turn?.role === 'assistant') &&
        typeof turn.content === 'string' &&
        turn.content.trim() !== ''
    )
    .slice(-HISTORY.turns)
    .map(({ role, content }) => ({ role, content: content.slice(0, HISTORY.length) }));
}

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const question = typeof body?.message === 'string' ? body.message.trim() : '';

  if (!question) return fail('Please type a question first.', 400);
  if (question.length > MAX_QUESTION) {
    return fail(`Please keep the question under ${MAX_QUESTION} characters.`, 400);
  }
  if (!process.env.GROQ_API_KEY) {
    return fail(`The assistant is switched off right now. Please write to ${siteConfig.email} instead.`, 503);
  }

  try {
    const completion = await groq.chat.completions.create({
      model: 'openai/gpt-oss-120b',
      messages: [
        { role: 'system', content: getSystemPrompt() },
        ...readHistory(body.conversationHistory),
        { role: 'user', content: question },
      ],
      // Low, because the answers have to stay with the facts
      temperature: 0.3,
      reasoning_effort: 'low',
      include_reasoning: false,
      max_completion_tokens: 1200,
      stream: true,
    });

    const encoder = new TextEncoder();
    const answer = new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          for await (const chunk of completion) {
            const text = chunk.choices[0]?.delta?.content;
            if (text) controller.enqueue(encoder.encode(text));
          }
          controller.close();
        } catch (error) {
          console.error('The answer was cut off:', error);
          controller.error(error);
        }
      },
      cancel() {
        completion.controller.abort();
      },
    });

    return new Response(answer, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    console.error('The assistant could not be reached:', error);
    const busy = (error as { status?: number }).status === 429;
    return busy
      ? fail('Too many questions are coming in right now. Please try again in a minute.', 429)
      : fail('The assistant could not be reached. Please try again.', 502);
  }
}
