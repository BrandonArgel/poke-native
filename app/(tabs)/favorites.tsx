import { PokemonCard } from "@/components/Pokemon/PokemonCard";
import { SafeAreaViewContainer } from "@/containers/SafeAreaView";
import { usePokemonDetailStore } from "@/store/pokemonDetailStore";
import { FlatList, Platform, StyleSheet, View } from "react-native";

export const Favorites = () => {
  const { favorites } = usePokemonDetailStore();

  return (
    <SafeAreaViewContainer>
      <View style={{ flex: 1 }}>
        <FlatList
          data={favorites}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          keyExtractor={(pokemon) => String(pokemon.id)}
          renderItem={({ item }) => (
            <PokemonCard {...item} number={String(item.id)} />
          )}
          contentContainerStyle={styles.FlatListContentContainer}
        />
      </View>
    </SafeAreaViewContainer>
  );
};

const styles = StyleSheet.create({
  FlatListContentContainer: {
    paddingHorizontal: 5,
    zIndex: 3,
    justifyContent: "center",
    marginTop: Platform.OS === "android" ? 30 : 0,
  },
  Spinner: {
    marginTop: 18,
    marginBottom: Platform.OS === "android" ? 90 : 60,
  },
});

export default Favorites;
