import { SafeAreaViewContainer } from "@/containers/SafeAreaView";
import { useSearchParams } from "expo-router/build/hooks";
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Background } from "@/components/Pokemon/IndividualPokemon/Background";
import { Header } from "@/components/Pokemon/IndividualPokemon/Header";
import { Stats } from "@/components/Pokemon/IndividualPokemon/Stats";
import { Types } from "@/components/Pokemon/IndividualPokemon/Types";
import { useLoadSinglePokemon } from "@/hooks/useLoadSinglePokemon";
import { usePokemonDetailStore } from "@/store/pokemonDetailStore";

const Pokemon = () => {
  const params = useSearchParams();

  const idValue = params.get("id");
  const { loading, error } = useLoadSinglePokemon(String(idValue));
  const pokemonData = usePokemonDetailStore(
    (state) => state.currentPokemonData
  );

  return (
    <SafeAreaViewContainer>
      {loading && (
        <View>
          <ActivityIndicator
            size="small"
            style={styles.Spinner}
            color={"#DF0026"}
          />
        </View>
      )}
      {!loading && error && !pokemonData && (
        <View>
          <Text style={styles.errorText}>
            {"No se pudo cargar la información del Pokémon."}
          </Text>
        </View>
      )}
      {!loading && pokemonData && (
        <View>
          <ScrollView>
            <Header />
            <Background />
            <Types />
            <Stats />
          </ScrollView>
        </View>
      )}
    </SafeAreaViewContainer>
  );
};

const styles = StyleSheet.create({
  ButtonContainer: {
    position: "absolute",
  },
  PokemonName: {
    color: "white",
  },
  PokemonId: {
    color: "white",
  },
  loadingText: {
    paddingHorizontal: 18,
    color: "white",
    fontSize: 18,
    textAlign: "center",
  },
  errorText: {
    paddingHorizontal: 18,
    color: "red",
    fontSize: 18,
    textAlign: "center",
  },
  Spinner: {
    marginTop: 30,
    marginBottom: Platform.OS === "android" ? 90 : 60,
  },
});

export default Pokemon;
