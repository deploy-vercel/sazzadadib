// components/chat/ChatPanel.tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, Square, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { RichText } from './RichText';
import { useAssistant } from './useAssistant';

const SUGGESTIONS = [
  'What is Sazzad working on right now?',
  'Explain DUGO in simple terms',
  'Which projects can I try online?',
  'What kind of positions is he open to?',
];

interface ChatPanelProps {
  open: boolean;
  onClose: () => void;
}

/**
 * The conversation is laid out like a diarized transcript: one track per speaker, a span
 * for every turn, and only the turn that is still running is marked.
 */
export function ChatPanel({ open, onClose }: ChatPanelProps) {
  const { turns, answering, ask, retry, stop, clear } = useAssistant();
  const [draft, setDraft] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  /** Follows new text only while the reader is at the end of the conversation */
  const following = useRef(true);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open === open) return;
    if (!open) {
      dialog.close();
    } else if (window.matchMedia('(min-width: 40rem)').matches) {
      // Beside the page, which stays usable
      dialog.show();
      inputRef.current?.focus();
    } else {
      dialog.showModal();
    }
  }, [open]);

  useEffect(() => {
    const log = logRef.current;
    if (log && following.current) log.scrollTop = log.scrollHeight;
  }, [turns]);

  const submit = (question: string) => {
    const text = question.trim();
    if (!text || answering) return;
    following.current = true;
    setDraft('');
    ask(text);
    inputRef.current?.focus({ preventScroll: true });
  };

  const last = turns.at(-1);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="assistant-title"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
        }
      }}
      className="chat-panel fixed inset-0 z-40 m-0 hidden h-dvh max-h-none w-full max-w-none flex-col bg-raised text-ink open:flex sm:inset-auto sm:right-(--gutter) sm:bottom-5 sm:h-[min(39rem,calc(100dvh-var(--header)-2.5rem))] sm:w-[27rem] sm:border sm:border-ink"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line py-3 pr-2 pl-5">
        <div className="pt-1.5">
          <h2 id="assistant-title" className="text-[1.25rem] leading-none font-[560] tracking-[-0.015em]">
            Ask about my work
          </h2>
          <p className="type-note mt-1.5 text-soft">
            {turns.length > 0 ? (
              <button type="button" onClick={clear} className="link marker">
                Start over
              </button>
            ) : (
              'An AI assistant that knows this site'
            )}
          </p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close the assistant" className="grid size-11 shrink-0 place-items-center">
          <X size={22} strokeWidth={1.75} aria-hidden />
        </button>
      </div>

      <div
        ref={logRef}
        onScroll={(event) => {
          const { scrollHeight, scrollTop, clientHeight } = event.currentTarget;
          following.current = scrollHeight - scrollTop - clientHeight < 48;
        }}
        // Scrollable areas need to be reachable by keyboard
        tabIndex={0}
        role="region"
        aria-label="Conversation"
        className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-5 py-5"
      >
        {turns.length === 0 ? (
          <div className="mt-auto">
            <p className="type-lead max-w-[18em]">
              Research, projects, experience, skills: ask me anything about Sazzad’s work.
            </p>
            <ul className="ruled mt-6">
              {SUGGESTIONS.map((question) => (
                <li key={question}>
                  <button type="button" onClick={() => submit(question)} className="group w-full py-2.5 text-left">
                    <span className="marker -mx-1 px-1 pt-0.5">{question}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <ol className="grid gap-5">
            {turns.map((turn) => {
              const running = answering && turn === last;
              const mine = turn.role === 'user';
              return (
                <li key={turn.id} className="grid grid-cols-[0.25rem_0.25rem_minmax(0,1fr)] gap-x-1">
                  <span
                    aria-hidden
                    className={cn('row-start-1 transition-colors duration-500', mine ? 'col-start-1 bg-ink' : 'col-start-2', !mine && (running ? 'bg-now' : 'bg-edge'))}
                  />
                  <div className="col-start-3 row-start-1 pl-3">
                    <p className="type-note mb-0.5 text-soft">{mine ? 'You' : 'Assistant'}</p>
                    {mine ? (
                      <p className="break-words whitespace-pre-wrap">{turn.content}</p>
                    ) : (
                      <RichText text={turn.content} streaming={running} />
                    )}
                    {turn.problem && !running && (
                      <p className={cn(turn.content && 'mt-2.5')}>
                        <span className="text-soft">{turn.problem}</span>{' '}
                        {turn === last && (
                          <button type="button" onClick={retry} className="link marker">
                            Try again
                          </button>
                        )}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      {/* Answers are read out once, when they are complete */}
      <p role="status" className="sr-only">
        {answering ? 'The assistant is answering.' : last?.role === 'assistant' && (last.problem ?? last.content)}
      </p>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit(draft);
        }}
        className="border-t border-line px-5 pt-3 pb-3"
      >
        <div className="flex items-end gap-3 border-b border-edge focus-within:border-ink">
          <label htmlFor="assistant-question" className="sr-only">
            Your question
          </label>
          <textarea
            ref={inputRef}
            id="assistant-question"
            rows={1}
            maxLength={1000}
            value={draft}
            placeholder="Type a question"
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault();
                submit(draft);
              }
            }}
            className="field-sizing-content max-h-32 min-h-11 flex-1 resize-none bg-transparent py-2.5 outline-none placeholder:text-soft"
          />
          {answering ? (
            <button type="button" onClick={stop} aria-label="Stop the answer" className="grid size-11 shrink-0 place-items-center">
              <Square size={16} fill="currentColor" aria-hidden />
            </button>
          ) : (
            <button
              type="submit"
              aria-label="Send the question"
              disabled={!draft.trim()}
              className="mb-1.5 grid size-9 shrink-0 place-items-center bg-ink text-raised transition-colors enabled:hover:bg-now enabled:hover:text-on-now disabled:bg-transparent disabled:text-soft"
            >
              <ArrowUp size={20} strokeWidth={2} aria-hidden />
            </button>
          )}
        </div>
        <p className="type-note mt-2 text-soft">Answers are written by an AI model and can be wrong.</p>
      </form>
    </dialog>
  );
}
