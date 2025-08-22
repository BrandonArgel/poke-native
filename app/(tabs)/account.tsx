import { LoginForm } from "@/components/Auth/LoginForm";
import { UserData } from "@/components/Auth/UserData";
import { SafeAreaViewContainer } from "@/containers/SafeAreaView";
import { View } from "react-native";

import { useAuthStore } from "@/store/authStore";

const Account = () => {
  const { authData } = useAuthStore((state) => state);

  return (
    <SafeAreaViewContainer>
      <View style={{ flex: 1 }}>{authData ? <UserData /> : <LoginForm />}</View>
    </SafeAreaViewContainer>
  );
};

export default Account;
