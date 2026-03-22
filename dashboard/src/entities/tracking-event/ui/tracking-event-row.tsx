import type { TrackingEvent } from '../model/tracking-event.types';

interface TrackingEventRowProps {
  event: TrackingEvent;
}

export function TrackingEventRow({ event }: TrackingEventRowProps): JSX.Element {
  return (
    <div className="flex gap-3 py-1 text-sm border-b">
      <span className="text-xs text-muted-foreground w-32 shrink-0">
        {new Date(event.timestamp).toLocaleTimeString()}
      </span>
      <span className="font-mono text-xs">{event.kind}</span>
    </div>
  );
}
