import { useParams } from 'react-router-dom';
import { EventTimeline } from '@/widgets/event-timeline';

export function TrackingDetailPage(): JSX.Element {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="p-6 flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Tracking Detail</h1>
      <p className="text-sm text-muted-foreground">ID: {id}</p>
      <EventTimeline />
    </div>
  );
}
