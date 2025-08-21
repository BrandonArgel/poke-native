import { PokemonFinalExtendedData } from "@/utils/types/PokeTypes";
import { create } from "zustand";

interface PokemonDetailState {
  currentPokemonData: PokemonFinalExtendedData | null;
  setPokemonData: (data: PokemonFinalExtendedData) => void;
  clearPokemonData: () => void;
  favorites: PokemonFinalExtendedData[];
  addFavorite: (pokemon: PokemonFinalExtendedData) => void;
  removeFavorite: (pokemon: PokemonFinalExtendedData) => void;
}

export const usePokemonDetailStore = create<PokemonDetailState>((set) => ({
  currentPokemonData: null,
  setPokemonData: (data) => set({ currentPokemonData: data }),
  clearPokemonData: () => set({ currentPokemonData: null }),
  favorites: [],
  addFavorite: (pokemon) =>
    set((state) => ({ favorites: [...state.favorites, pokemon] })),
  removeFavorite: (pokemon) =>
    set((state) => ({
      favorites: state.favorites.filter((fav) => fav.id !== pokemon.id),
    })),
}));
