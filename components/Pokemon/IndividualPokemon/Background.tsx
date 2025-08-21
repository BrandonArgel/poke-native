import { Image, SafeAreaView, StyleSheet, Text, View } from "react-native";

import { usePokemonDetailStore } from "@/store/pokemonDetailStore";
import { capitalize } from "@/utils/capitalize";
import { getColourByPokemonType } from "@/utils/getColorByPokemonType";

export const Background = () => {
  const { currentPokemonData } = usePokemonDetailStore();

  const PokemonColour: string = getColourByPokemonType(
    currentPokemonData?.types[0] || ""
  );
  const bgStyles = { backgroundColor: PokemonColour, ...styles.Background };

  return (
    <>
      <View style={bgStyles} />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.imageContainer}>
          <View style={styles.pseudoBeforeShadow} />
          <Image
            source={{ uri: currentPokemonData?.image }}
            style={styles.image}
          />
        </View>
        <View style={styles.header}>
          <Text style={styles.name}>
            #{`${currentPokemonData?.order}`.padStart(3, "0")}
            <strong> {capitalize(currentPokemonData?.name || "")} </strong>
          </Text>
        </View>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    marginHorizontal: 20,
    marginTop: 30,
  },
  imageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    top: 30,
    position: "relative",
  },
  pseudoBeforeShadow: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    zIndex: 0,
    bottom: -75,
    transform: [{ scaleX: 2 }],
  },
  image: {
    width: 250,
    height: 250,
    resizeMode: "contain",
    filter: "drop-shadow(0 5px 5px rgba(0, 0, 0, 0.4))",
  },
  header: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 51,
  },
  name: {
    color: "#fff",
    fontSize: 21,
  },
  Background: {
    width: "100%",
    height: 354,
    justifyContent: "center",
    position: "absolute",
    borderBottomEndRadius: 690,
    borderBottomLeftRadius: 300,
    transform: [{ scaleX: 2 }],
    zIndex: -3,
  },
});
