import type { Agent } from '../model/agent.types';
import { AgentStatusIndicator } from './agent-status-indicator';

interface AgentCardProps {
  agent: Agent;
}

export function AgentCard({ agent }: AgentCardProps): JSX.Element {
  return (
    <div className="rounded border p-3 flex items-center gap-2">
      <AgentStatusIndicator status={agent.status} />
      <div>
        <p className="font-medium text-sm">{agent.name}</p>
        <p className="text-xs text-muted-foreground">{agent.id}</p>
      </div>
    </div>
  );
}
