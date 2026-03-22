export type AgentStatus = 'idle' | 'running' | 'error' | 'done';

export interface Agent {
  id: string;
  name: string;
  status: AgentStatus;
  startedAt: string;
  updatedAt: string;
}
