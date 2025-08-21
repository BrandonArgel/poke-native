import { usePokemonDetailStore } from "@/store/pokemonDetailStore";
import { capitalize } from "@/utils/capitalize";
import { getErrorMessage } from "@/utils/getErrorMessage";
import {
  showErrorMessage,
  showMessage,
  showSuccessMessage,
  ToasterId,
} from "@/utils/showMessage";
import { UserDetailsType } from "@/utils/types/db/UserType";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";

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

        showSuccessMessage({
          title: `${pokemonName} ha sido eliminado de tus favoritos.`,
          options: {
            toasterId: ToasterId.Pokemon,
          },
        });
      } catch (error) {
        showErrorMessage({
          title: "Error al eliminar Pokemon de favoritos",
          description: getErrorMessage(error),
        });
      }
    } else {
      // Add to favorites
      try {
        addFavorite(currentPokemonData);

        showSuccessMessage({
          title: `${pokemonName} ha sido añadido a tus favoritos.`,
          options: {
            toasterId: ToasterId.Pokemon,
          },
        });
      } catch (error) {
        showErrorMessage({
          title: "Error al añadir Pokemon a favoritos",
          description: getErrorMessage(error),
        });
      }
    }
  };

  const handleLoginRedirect = () => {
    showMessage({
      title: "Debes iniciar sesión para añadir a favoritos",
      options: {
        toasterId: ToasterId.Pokemon,
      },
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
