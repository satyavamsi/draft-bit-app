import { View, Text } from "react-native";

export default function MapScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-2xl font-bold text-gray-800">Map Screen</Text>
      <Text className="text-gray-500 mt-2">Pins will render here</Text>
    </View>
  );
}
