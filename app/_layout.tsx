import { useColorScheme } from "@/hooks/useColorScheme";
import { ToasterId } from "@/utils/showMessage";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import { Toaster } from "sonner";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Toaster
        id={ToasterId.Global}
        theme={colorScheme === "dark" ? "dark" : "light"}
        position="top-right"
        richColors
      />
      <Toaster
        id={ToasterId.Pokemon}
        theme={colorScheme === "dark" ? "dark" : "light"}
        position="bottom-right"
        richColors
      />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="pokemon/[id]"
          options={{
            headerShown: false,
            title: "",
            headerTransparent: true,
          }}
        />
        <Stack.Screen
          name="login"
          options={{
            presentation: "modal",
            headerShown: false,
          }}
        />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
