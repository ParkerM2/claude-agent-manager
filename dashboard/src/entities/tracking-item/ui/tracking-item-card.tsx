import type { TrackingItem } from '../model/tracking-item.types';

interface TrackingItemCardProps {
  item: TrackingItem;
}

export function TrackingItemCard({ item }: TrackingItemCardProps): JSX.Element {
  return (
    <div className="rounded border p-3">
      <p className="font-medium text-sm">{item.label}</p>
      <p className="text-xs text-muted-foreground">{item.status}</p>
    </div>
  );
}
