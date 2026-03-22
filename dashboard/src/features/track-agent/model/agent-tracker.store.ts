import { create } from 'zustand';
import type { TrackingEvent } from '@/entities/tracking-event';

interface AgentTrackerState {
  events: TrackingEvent[];
  isConnected: boolean;
  addEvent: (event: TrackingEvent) => void;
  setConnected: (connected: boolean) => void;
  clearEvents: () => void;
}

export const useAgentTrackerStore = create<AgentTrackerState>((set) => ({
  events: [],
  isConnected: false,
  addEvent: (event) => set((state) => ({ events: [...state.events, event] })),
  setConnected: (isConnected) => set({ isConnected }),
  clearEvents: () => set({ events: [] }),
}));
