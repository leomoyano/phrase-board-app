import { create } from "zustand";

export type Phrase = { id: string; text: string };
type State = {
  items: Phrase[];
  query: string;
  add: (text: string) => void;
  remove: (id: string) => void;
  setQuery: (q: string) => void;
  hydrate: (items: Phrase[]) => void;
};

const KEY = "phrases:v1";

export const usePhrasesStore = create<State>((set, get) => ({
  items: [],
  query: "",

  hydrate: (items) => set({ items }),

  add: (text) => {
    const t = text.trim();
    if (!t) return;
    set({ items: [{ id: crypto.randomUUID(), text: t }, ...get().items] });
  },

  remove: (id) => set({ items: get().items.filter((i) => i.id !== id) }),

  setQuery: (q) => set({ query: q }),
}));

const raw = localStorage.getItem(KEY);
if (raw) {
  try {
    const parsed = JSON.parse(raw) as { items: Phrase[] };
    usePhrasesStore.getState().hydrate(parsed.items ?? []);
  } catch {
    console.log('No se pudieron cargar frases del localStorage:')
  }
}
usePhrasesStore.subscribe((s) => {
  localStorage.setItem(KEY, JSON.stringify({ items: s.items }));
});
