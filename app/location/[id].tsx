import { ScrollView, View, Text, Image } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useLocation } from "../../hooks/useLocationQueries";
import { LoadingSpinner } from "../../components/LoadingSpinner";
import { ErrorMessage } from "../../components/ErrorMessage";

export default function LocationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: location, isLoading, isError, error } = useLocation(id);

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorMessage message={error.message} />;

  return (
    <ScrollView className="flex-1 bg-brand-bg">
      {/* Avatar */}
      <Image
        source={{ uri: location!.image }}
        className="w-full"
        style={{ height: 280 }}
        resizeMode="cover"
      />

      <View className="px-5 pt-5 pb-10 gap-5">
        {/* Name + description */}
        <View className="gap-1">
          <Text className="text-2xl font-bold text-white">{location!.name}</Text>
          <Text className="text-brand-muted text-base">{location!.description}</Text>
        </View>

        {/* Coordinates card */}
        <View className="bg-brand-surface rounded-2xl p-4 gap-3">
          <Text className="text-white font-semibold text-sm uppercase tracking-widest opacity-60">
            Coordinates
          </Text>
          <View className="flex-row gap-4">
            <View className="flex-1 bg-brand-surface-light rounded-xl p-3 gap-1">
              <View className="flex-row items-center gap-1">
                <Ionicons name="location-outline" size={14} color="#a8b4cc" />
                <Text className="text-brand-muted text-xs">Latitude</Text>
              </View>
              <Text className="text-white font-semibold">
                {location!.latitude.toFixed(4)}
              </Text>
            </View>
            <View className="flex-1 bg-brand-surface-light rounded-xl p-3 gap-1">
              <View className="flex-row items-center gap-1">
                <Ionicons name="navigate-outline" size={14} color="#a8b4cc" />
                <Text className="text-brand-muted text-xs">Longitude</Text>
              </View>
              <Text className="text-white font-semibold">
                {location!.longitude.toFixed(4)}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
