import { create } from 'zustand';

interface SearchStore {
  recentSearches: string[];
  addSearch: (query: string) => void;
  clearSearches: () => void;
}

export const useSearchStore = create<SearchStore>((set) => ({
  recentSearches: [],

  addSearch: (query: string) => {
    if (!query.trim()) return;
    set((state) => {
      const filtered = state.recentSearches.filter((s) => s !== query);
      return { recentSearches: [query, ...filtered].slice(0, 10) }; // keep last 10
    });
  },

  clearSearches: () => set({ recentSearches: [] }),
}));