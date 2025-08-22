import { useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { capitalize } from "@/utils/capitalize";
import { getColourByPokemonType } from "@/utils/getColorByPokemonType";
import { PokemonFinalData } from "@/utils/types/PokeTypes";

const PokemonCard: React.FC<PokemonFinalData> = ({ ...PokemonFinalData }) => {
  const router = useRouter();

  const PokemonColor: string = getColourByPokemonType(
    String(PokemonFinalData.types)
  );
  const bgStyles = { backgroundColor: PokemonColor, ...styles.Background };

  const goToPokemon = () => {
    router.push({
      pathname: "/pokemon/[id]",
      params: {
        id: PokemonFinalData?.number ?? "",
      },
    });
  };
  return (
    <Pressable onPress={goToPokemon} style={styles.MainContainer}>
      <View style={styles.PokemonSecondaryContainer}>
        <View style={bgStyles}>
          {PokemonFinalData.image && (
            <View style={styles.ImageWrapper}>
              <View style={styles.ImageBackground}>
                <Image
                  source={{ uri: PokemonFinalData.image }}
                  style={styles.Image}
                />
              </View>
            </View>
          )}
          <Text style={styles.PokemonText}>
            #{`${PokemonFinalData.order}`.padStart(3, "0")} {""}
            <Text style={styles.NameWrapper}>{capitalize(PokemonFinalData.name)}</Text>
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    margin: 3,
  },
  PokemonSecondaryContainer: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 6,
  },
  ImageWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  Image: {
    display: "flex",
    width: 120,
    height: 120,
    filter: "drop-shadow(0 5px 5px rgba(0, 0, 0, 0.25))",
  },
  ImageBackground: {
    backgroundColor: "#FFFFFF55",
    borderRadius: "50%",
    padding: 15,
  },
  PokemonText: {
    color: "white",
    textAlign: "center",
    fontSize: 15,
  },
  Background: {
    flex: 1,
    borderRadius: 6,
    padding: 10,
    justifyContent: "center",
  },
  NameWrapper: {
    fontWeight: "700",
  },
});

export { PokemonCard };

