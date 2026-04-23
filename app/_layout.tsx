import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="pontos/[id]" />
        <Stack.Screen
          name="cadastro"
          options={{ headerShown: true, title: "Cadastro" }}
        />
      </Stack>
    </SafeAreaProvider>
  );
}
