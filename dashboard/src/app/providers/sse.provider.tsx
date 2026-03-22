import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react';
import { SSE_URL } from '@/shared/config';

interface SseContextValue {
  subscribe: (handler: (event: MessageEvent) => void) => () => void;
}

const SseContext = createContext<SseContextValue | null>(null);

export function SseProvider({ children }: { children: ReactNode }): JSX.Element {
  const handlersRef = useRef<Set<(event: MessageEvent) => void>>(new Set());

  useEffect(() => {
    const es = new EventSource(SSE_URL);
    es.onmessage = (e) => {
      handlersRef.current.forEach((h) => h(e));
    };
    return () => es.close();
  }, []);

  function subscribe(handler: (event: MessageEvent) => void): () => void {
    handlersRef.current.add(handler);
    return () => handlersRef.current.delete(handler);
  }

  return (
    <SseContext.Provider value={{ subscribe }}>
      {children}
    </SseContext.Provider>
  );
}

export function useSseContext(): SseContextValue {
  const ctx = useContext(SseContext);
  if (!ctx) throw new Error('useSseContext must be used within SseProvider');
  return ctx;
}
