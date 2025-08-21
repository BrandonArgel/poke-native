import pokeImage from "@/assets/images/pokeball.png";
import { FontAwesome } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Image } from "react-native";

import { useAuthStore } from "@/store/authStore";

export default function TabLayout() {
  const authData = useAuthStore((state) => state.authData);

  return (
    <Tabs initialRouteName="pokedex">
      <Tabs.Screen
        name="index"
        // estas options quitan a index del tab navigator
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="favorites"
        options={{
          title: "Favorites",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="heart" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="pokedex"
        options={{
          headerTitle: "",
          tabBarLabel: "",
          tabBarIcon: () => RenderImage(),
          headerTransparent: true,
        }}
      />

      <Tabs.Screen
        name="account"
        options={{
          title: authData ? "Account" : "Login",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="user" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}

const RenderImage = () => {
  return (
    // require solo acepta rutas estáticas
    <Image
      source={pokeImage || require("../../assets/images/pokeball.png")}
      style={{ width: 65, height: 67, top: -21 }}
    />
  );
};
