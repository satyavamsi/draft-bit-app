import "../global.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 2,
    },
  },
});

const navyHeader = {
  headerStyle: { backgroundColor: "#1a3a8a" },
  headerTintColor: "#ffffff",
  headerTitleStyle: { color: "#ffffff", fontWeight: "600" as const },
  headerShadowVisible: false,
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <Stack screenOptions={{ contentStyle: { backgroundColor: "#0d1b3e" } }}>
          <Stack.Screen name="index" options={{ headerShown: false, title: "Home" }} />
          <Stack.Screen name="map" options={{ title: "Explore", ...navyHeader }} />
          <Stack.Screen name="location/[id]" options={{ title: "Location", ...navyHeader }} />
        </Stack>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
