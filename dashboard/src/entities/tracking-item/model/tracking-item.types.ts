export type TrackingStatus = 'pending' | 'active' | 'completed' | 'failed';

export interface TrackingItem {
  id: string;
  agentId: string;
  label: string;
  status: TrackingStatus;
  createdAt: string;
  updatedAt: string;
}
