import { useSse } from '@/shared/api';
import type { TrackingEvent } from '@/entities/tracking-event';

export function useAgentEvents(
  trackingId: string,
  onEvent: (event: TrackingEvent) => void,
): void {
  useSse(`/api/events?trackingId=${trackingId}`, (msg) => {
    try {
      const event = JSON.parse(msg.data as string) as TrackingEvent;
      onEvent(event);
    } catch {
      // ignore malformed events
    }
  });
}
