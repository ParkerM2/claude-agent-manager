import type { AgentStatus } from '../model/agent.types';

const STATUS_COLORS: Record<AgentStatus, string> = {
  idle: 'bg-gray-400',
  running: 'bg-green-500',
  error: 'bg-red-500',
  done: 'bg-blue-500',
};

interface AgentStatusIndicatorProps {
  status: AgentStatus;
}

export function AgentStatusIndicator({ status }: AgentStatusIndicatorProps): JSX.Element {
  return (
    <span
      className={`inline-block w-2 h-2 rounded-full ${STATUS_COLORS[status]}`}
      title={status}
    />
  );
}
