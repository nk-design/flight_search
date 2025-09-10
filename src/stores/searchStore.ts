import { create } from "zustand";

interface Flight {
  id: string;
  from: string;
  to: string;
  depart: string;
  return?: string;
  price: number;
  airline: string;
}

interface SearchState {
  type: string;
  from: string;
  to: string;
  depart: string;
  return: string;
  adults: string;
  children: string;
  infants: string;
  cls: string;
  results: Flight[];
  setSearch: (updates: Partial<SearchState>) => void;
  setResults: (flights: Flight[]) => void;
}

export const useSearchStore = create<SearchState>((set) => ({
  type: "round",
  from: "",
  to: "",
  depart: "",
  return: "",
  adults: "1",
  children: "0",
  infants: "0",
  cls: "economy",
  results: [],
  setSearch: (updates) => set((state) => ({ ...state, ...updates })),
  setResults: (r)=>set({results:r}),
}));
