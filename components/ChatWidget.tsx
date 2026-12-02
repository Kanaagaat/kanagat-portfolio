'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import Link from 'next/link';
import { Fragment, useEffect, useRef, useState } from 'react';
import type { UI } from '@/lib/content';
import { OPEN_AGENT_EVENT } from './AgentButton';

const MAX_CHARS = 1000;
const TOKEN = /(https?:\/\/[^\s]+|\/projects\/[a-z0-9-]+|[\w.+-]+@[\w-]+\.[a-z]{2,})/gi;

function Linkified({ text }: { text: string }) {
  return text.split(TOKEN).map((chunk, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{chunk}</Fragment>;
    const trailing = chunk.match(/[.,;:!?)]+$/)?.[0] ?? '';
    const value = trailing ? chunk.slice(0, -trailing.length) : chunk;
    const link = value.startsWith('/') ? (
      <Link href={value}>{value}</Link>
    ) : value.includes('@') && !value.startsWith('http') ? (
      <a href={`mailto:${value}`}>{value}</a>
    ) : (
      <a href={value} target="_blank" rel="noopener">
        {value.replace(/^https?:\/\//, '')}
      </a>
    );
    return (
      <Fragment key={i}>
        {link}
        {trailing}
      </Fragment>
    );
  });
}

export function ChatWidget({ labels, locale }: { labels: UI['chat']; locale: 'en' | 'ru' }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [transport] = useState(() => new DefaultChatTransport({ api: '/api/chat', body: { locale } }));
  const { messages, sendMessage, status, error, regenerate } = useChat({ transport });
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const busy = status === 'submitted' || status === 'streaming';

  const send = (text: string) => {
    const value = text.trim().slice(0, MAX_CHARS);
    if (!value || busy) return;
    sendMessage({ text: value });
    setInput('');
  };

  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true);
      const question = (e as CustomEvent<{ question?: string }>).detail?.question;
      if (question) send(question);
    };
    window.addEventListener(OPEN_AGENT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_AGENT_EVENT, onOpen);
  });

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, status, open]);

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => launcherRef.current?.focus());
  };

  if (!open) {
    return (
      <button ref={launcherRef} type="button" className="agent-launch" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <span className="agent-launch__dot" aria-hidden="true">
          <span>*</span>
        </span>
        {labels.launcher}
      </button>
    );
  }

  return (
    <section className="agent" role="dialog" aria-modal="false" aria-labelledby="agent-title">
      <div className="agent__head">
        <span className="agent-launch__dot" aria-hidden="true">
          <span>*</span>
        </span>
        <div>
          <h2 id="agent-title">{labels.title}</h2>
          <p>{labels.subtitle}</p>
        </div>
        <button type="button" className="agent__close" onClick={close} aria-label={labels.close}>
          ✕
        </button>
      </div>

      <div ref={logRef} className="agent__log" aria-live="polite">
        <div className="agent__msg agent__msg--assistant">{labels.intro}</div>

        {messages.length === 0 && (
          <div className="agent__suggest">
            {labels.suggestions.map((s) => (
              <button key={s} type="button" onClick={() => send(s)}>
                {s}
              </button>
            ))}
          </div>
        )}

        {messages.map((m) => {
          const text = m.parts.map((p) => (p.type === 'text' ? p.text : '')).join('');
          if (!text) return null;
          return (
            <div key={m.id} className={`agent__msg agent__msg--${m.role === 'user' ? 'user' : 'assistant'}`}>
              {m.role === 'user' ? text : <Linkified text={text} />}
            </div>
          );
        })}

        {status === 'submitted' && (
          <span className="vchat__typing" aria-label={labels.typing}>
            <i />
            <i />
            <i />
          </span>
        )}

        {error && (
          <div className="agent__error" role="alert">
            {labels.error}
            <button type="button" onClick={() => regenerate()}>
              {labels.retry}
            </button>
          </div>
        )}
      </div>

      <form
        className="agent__form"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <label htmlFor="agent-input" className="sr-only" style={{ position: 'absolute', left: -9999 }}>
          {labels.inputLabel}
        </label>
        <textarea
          id="agent-input"
          ref={inputRef}
          className="agent__input"
          rows={1}
          maxLength={MAX_CHARS}
          placeholder={labels.placeholder}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              send(input);
            }
          }}
        />
        <button type="submit" className="agent__send" disabled={busy || !input.trim()}>
          {labels.send}
        </button>
      </form>
    </section>
  );
}
