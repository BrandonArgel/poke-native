import { usePokemonDetailStore } from "@/store/pokemonDetailStore";
import { capitalize } from "@/utils/capitalize";
import { getErrorMessage } from "@/utils/getErrorMessage";
import { UserDetailsType } from "@/utils/types/db/UserType";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import Toast from "react-native-toast-message";

interface FavoritesProps {
  authData: UserDetailsType | null;
}

export const Favorites = ({ authData }: FavoritesProps) => {
  const router = useRouter();
  const { addFavorite, removeFavorite } = usePokemonDetailStore();
  const { currentPokemonData, favorites } = usePokemonDetailStore(
    (state) => state
  );

  const isPokemonInFavorites = favorites.some(
    (favorite) => favorite.id === currentPokemonData?.id
  );

  const handleAddFavourite = () => {
    if (!currentPokemonData?.id) return;

    const pokemonName = capitalize(currentPokemonData.name);

    if (isPokemonInFavorites) {
      // Remove from favorites
      try {
        removeFavorite(currentPokemonData);

        Toast.show({
          type: "success",
          text1: `${pokemonName} ha sido eliminado de tus favoritos.`,
          position: "bottom",
        });
      } catch (error) {
        Toast.show({
          type: "error",
          text1: "Error al eliminar Pokemon de favoritos",
          text2: getErrorMessage(error),
          position: "bottom",
        });
      }
    } else {
      // Add to favorites
      try {
        addFavorite(currentPokemonData);

        Toast.show({
          type: "success",
          text1: `${pokemonName} ha sido añadido a tus favoritos.`,
          position: "bottom",
        });
      } catch (error) {
        Toast.show({
          type: "error",
          text1: "Error al añadir Pokemon a favoritos",
          text2: getErrorMessage(error),
          position: "bottom",
        });
      }
    }
  };

  const handleLoginRedirect = () => {
    Toast.show({
      type: "info",
      text1: "Debes iniciar sesión para añadir a favoritos",
      position: "bottom",
    });

    router.push("/login");
  };

  return (
    <View style={styles.iconContainer}>
      <FontAwesome
        name={isPokemonInFavorites ? "heart" : "heart-o"}
        size={24}
        color="black"
        onPress={authData ? handleAddFavourite : handleLoginRedirect}
        style={styles.iconStyles}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    position: "absolute",
    right: 15,
    top: 15,
  },
  iconStyles: { color: "white" },
});
