import { useEffect, useRef } from 'react';

export function useSse(url: string, onMessage: (event: MessageEvent) => void): void {
  const onMessageRef = useRef(onMessage);
  onMessageRef.current = onMessage;

  useEffect(() => {
    const es = new EventSource(url);
    es.onmessage = (e) => onMessageRef.current(e);
    return () => es.close();
  }, [url]);
}
