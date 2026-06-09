import { View, Text } from "react-native";

interface Props {
  message: string;
}

export function ErrorMessage({ message }: Props) {
  return (
    <View className="flex-1 items-center justify-center px-6 bg-brand-bg">
      <Text className="text-red-400 text-center text-base">{message}</Text>
    </View>
  );
}
