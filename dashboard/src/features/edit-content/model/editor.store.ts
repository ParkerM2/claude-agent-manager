import { create } from 'zustand';

interface EditorState {
  content: string;
  dirty: boolean;
  setContent: (content: string) => void;
  markClean: () => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  content: '',
  dirty: false,
  setContent: (content) => set({ content, dirty: true }),
  markClean: () => set({ dirty: false }),
}));
