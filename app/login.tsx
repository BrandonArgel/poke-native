import { LoginForm } from "@/components/Auth/LoginForm";
import { SafeAreaViewContainer } from "@/containers/SafeAreaView";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function LoginModal() {
  const router = useRouter();

  return (
    <SafeAreaViewContainer>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Login to your account</Text>
        <LoginForm />
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            position: "absolute",
            top: 15,
            right: 15,
            backgroundColor: "#eee",
            borderRadius: 20,
            paddingHorizontal: 15,
            paddingVertical: 8,
            zIndex: 10,
            elevation: 5, // for Android shadow
            shadowColor: "#000", // iOS shadow
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.3,
            shadowRadius: 3,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: "bold" }}>Return</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaViewContainer>
  );
}
