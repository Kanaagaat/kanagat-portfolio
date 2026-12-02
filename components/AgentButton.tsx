'use client';

export const OPEN_AGENT_EVENT = 'open-agent';

export function openAgent(question?: string) {
  window.dispatchEvent(new CustomEvent(OPEN_AGENT_EVENT, { detail: { question } }));
}

export function AgentButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => openAgent()}>
      {children}
    </button>
  );
}
