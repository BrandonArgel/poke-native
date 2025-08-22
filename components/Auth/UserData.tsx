import { Colors } from "@/constants/Colors";
import { useAuthStore } from "@/store/authStore";
import { usePokemonDetailStore } from "@/store/pokemonDetailStore";
import { Button, StyleSheet, Text, useColorScheme, View } from "react-native";
import Toast from "react-native-toast-message";
import { ItemMenu } from "./ItemMenu";

export const UserData = () => {
  const colorScheme = useColorScheme();
  const currentColors = Colors[colorScheme as keyof typeof Colors];
  const { clearAuthData } = useAuthStore();
  const { authData } = useAuthStore((state) => state);
  const { favorites } = usePokemonDetailStore();

  const logout = () => {
    clearAuthData();
    Toast.show({
      type: "success",
      text1: "Sesión cerrada correctamente",
    });
  };

  return (
    <View style={styles.content}>
      <View style={styles.titleBlock}>
        <Text style={[styles.title, { color: currentColors.text }]}>
          ¡Bienvenido, {authData?.firstName}!
        </Text>
      </View>

      <View style={styles.dataContent}>
        <ItemMenu title="Nombre" text={`${authData?.firstName}`} />
        <ItemMenu title="Username" text={`${authData?.username}`} />
        <ItemMenu title="Email" text={`${authData?.email}`} />
        <ItemMenu
          title="Total Favoritos"
          text={`${favorites.length} pokemons`}
        />
      </View>

      <View style={styles.logoutButtonContainer}>
        <Button title={"Desconectarse"} onPress={logout} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    marginHorizontal: 18,
    marginTop: 18,
  },
  titleBlock: {
    marginBottom: 27,
  },
  title: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 21,
  },
  dataContent: {
    marginBottom: 18,
  },
  logoutButtonContainer: {
    paddingTop: 21,
  },
});
