import { View, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function LocationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-2xl font-bold text-gray-800">Location Detail</Text>
      <Text className="text-gray-500 mt-2">ID: {id}</Text>
    </View>
  );
}
