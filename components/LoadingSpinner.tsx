import { ActivityIndicator, View } from "react-native";

export function LoadingSpinner() {
  return (
    <View className="flex-1 items-center justify-center bg-brand-bg">
      <ActivityIndicator size="large" color="#a855f7" />
    </View>
  );
}
