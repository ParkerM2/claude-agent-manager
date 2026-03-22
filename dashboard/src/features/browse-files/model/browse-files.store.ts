import { create } from 'zustand';

interface BrowseFilesState {
  currentPath: string;
  expandedDirs: Set<string>;
  setCurrentPath: (path: string) => void;
  toggleDir: (path: string) => void;
}

export const useBrowseFilesStore = create<BrowseFilesState>((set) => ({
  currentPath: '/',
  expandedDirs: new Set<string>(),
  setCurrentPath: (path) => set({ currentPath: path }),
  toggleDir: (path) =>
    set((state) => {
      const next = new Set(state.expandedDirs);
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return { expandedDirs: next };
    }),
}));
