import { AgentMonitorPanel } from '@/widgets/agent-monitor-panel';

export function OverviewPage(): JSX.Element {
  return (
    <div className="p-6 flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Dashboard Overview</h1>
      <AgentMonitorPanel />
    </div>
  );
}
