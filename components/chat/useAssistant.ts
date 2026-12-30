// components/chat/useAssistant.ts
'use client';

import { useEffect, useRef, useState } from 'react';

export interface Turn {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  /** Set when an answer did not arrive in full */
  problem?: string;
}

const NO_CONNECTION = 'The assistant could not be reached. Please check your connection and try again.';

/** Holds the conversation and streams each answer in as it is written. */
export function useAssistant() {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [answering, setAnswering] = useState(false);
  const request = useRef<AbortController | null>(null);

  useEffect(() => () => request.current?.abort(), []);

  const send = async (question: string, earlier: Turn[]) => {
    const id = (earlier.at(-1)?.id ?? 0) + 1;
    const answerId = id + 1;
    const update = (change: (turn: Turn) => Turn) =>
      setTurns((all) => all.map((turn) => (turn.id === answerId ? change(turn) : turn)));

    setTurns([
      ...earlier,
      { id, role: 'user', content: question },
      { id: answerId, role: 'assistant', content: '' },
    ]);
    setAnswering(true);

    const controller = new AbortController();
    request.current = controller;
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: question,
          conversationHistory: earlier.filter((turn) => turn.content).map(({ role, content }) => ({ role, content })),
        }),
        signal: controller.signal,
      });
      if (!response.ok || !response.body) {
        const data = await response.json().catch(() => null);
        update((turn) => ({ ...turn, problem: data?.error ?? NO_CONNECTION }));
        return;
      }

      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let received = false;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        received = true;
        update((turn) => ({ ...turn, content: turn.content + value }));
      }
      if (!received) update((turn) => ({ ...turn, problem: 'No answer came back. Please try again.' }));
    } catch {
      update((turn) => {
        if (controller.signal.aborted) return { ...turn, problem: 'Stopped.' };
        return { ...turn, problem: turn.content ? 'The answer was cut off.' : NO_CONNECTION };
      });
    } finally {
      if (request.current === controller) {
        request.current = null;
        setAnswering(false);
      }
    }
  };

  return {
    turns,
    answering,
    ask: (question: string) => send(question, turns),
    /** Asks the last question again in place of the answer that failed */
    retry: () => send(turns.at(-2)?.content ?? '', turns.slice(0, -2)),
    stop: () => request.current?.abort(),
    clear: () => {
      request.current?.abort();
      setTurns([]);
    },
  };
}
