export type TrackingEventKind =
  | 'agent_started'
  | 'agent_stopped'
  | 'tool_call'
  | 'tool_result'
  | 'message'
  | 'error';

export interface TrackingEvent {
  id: string;
  trackingId: string;
  kind: TrackingEventKind;
  timestamp: string;
  payload: Record<string, unknown>;
}
