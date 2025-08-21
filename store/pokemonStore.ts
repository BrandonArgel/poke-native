import { PokemonFinalExtendedData } from "@/utils/types/PokeTypes";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface PokemonStorageState {
  pokemon: PokemonFinalExtendedData | null;
  pokemons: PokemonFinalExtendedData[] | null;
  setPokemonData: (data: PokemonFinalExtendedData) => void;
  clearPokemonData: () => void;
  favoritePokemons: PokemonFinalExtendedData[] | null;
  addFavoritePokemon: (pokemon: PokemonFinalExtendedData) => void;
  removeFavoritePokemon: (id: number) => void;
}

export const usePokemonStorage = create<PokemonStorageState>()(
  persist(
    (set) => ({
      pokemon: null,
      pokemons: [],

      setPokemonData: (pokemonData) =>
        set((state) => ({
          pokemons: [...(state.pokemons || []), pokemonData],
        })),

      clearPokemonData: () => set({ pokemons: null }),

      favoritePokemons: [],

      addFavoritePokemon: (pokemon) =>
        set((state) => ({
          favoritePokemons: [...(state.favoritePokemons || []), pokemon],
        })),

      removeFavoritePokemon: (id) =>
        set((state) => ({
          favoritePokemons: (state.favoritePokemons || []).filter(
            (p) => p.id !== id
          ),
        })),
    }),
    {
      name: "pokemon-storage",
      storage: {
        getItem: async (name) => {
          const value = await AsyncStorage.getItem(name);
          return value ? JSON.parse(value) : null;
        },
        setItem: async (name, value) => {
          await AsyncStorage.setItem(name, JSON.stringify(value));
        },
        removeItem: async (name) => {
          await AsyncStorage.removeItem(name);
        },
      },
      partialize: (state) => ({
        pokemon: state.pokemon,
        pokemons: state.pokemons,
        setPokemonData: state.setPokemonData,
        clearPokemonData: state.clearPokemonData,
        favoritePokemons: state.favoritePokemons,
        addFavoritePokemon: state.addFavoritePokemon,
        removeFavoritePokemon: state.removeFavoritePokemon,
      }),
    }
  )
);
