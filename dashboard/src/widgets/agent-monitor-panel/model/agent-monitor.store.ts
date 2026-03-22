import { create } from 'zustand';
import type { Agent } from '@/entities/agent';

interface AgentMonitorState {
  agents: Agent[];
  selectedAgentId: string | null;
  setAgents: (agents: Agent[]) => void;
  selectAgent: (id: string | null) => void;
}

export const useAgentMonitorStore = create<AgentMonitorState>((set) => ({
  agents: [],
  selectedAgentId: null,
  setAgents: (agents) => set({ agents }),
  selectAgent: (selectedAgentId) => set({ selectedAgentId }),
}));
