import { PokemonList } from "@/components/Pokemon/PokemonList";
import { SafeAreaViewContainer } from "@/containers/SafeAreaView";
import { useLoadPokemons } from "@/hooks/useLoadPokemons";

export const Pokedex = () => {
  const { pokemons, loadPokemons, nextUrl } = useLoadPokemons();

  return (
    <SafeAreaViewContainer>
      <PokemonList
        pokemons={pokemons}
        onLoad={loadPokemons}
        isThereNext={nextUrl}
      />
    </SafeAreaViewContainer>
  );
};

export default Pokedex;
