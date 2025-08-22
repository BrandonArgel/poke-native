import { SafeAreaView } from 'react-native-safe-area-context';

export const SafeAreaViewContainer = ({ children }: { children: React.ReactNode }) => {
  return <SafeAreaView style={{ flex: 1 }}>{children}</SafeAreaView>;
};
