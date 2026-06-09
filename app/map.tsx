import { useRef, useState } from "react";
import MapView, { Marker } from "react-native-maps";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { useLocations } from "../hooks/useLocationQueries";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { ErrorMessage } from "../components/ErrorMessage";
import type { Location } from "../types/location";

const CARD_WIDTH = 220;
const CARD_GAP = 12;
const LIST_PADDING = 16;
const PIN_DELTA = { latitudeDelta: 0.5, longitudeDelta: 0.5 };

export default function MapScreen() {
  const router = useRouter();
  const mapRef = useRef<MapView>(null);
  const listRef = useRef<FlatList<Location>>(null);
  const { data: locations, isLoading, isError, error } = useLocations();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorMessage message={error.message} />;

  const initialRegion = {
    latitude: locations![0].latitude,
    longitude: locations![0].longitude,
    ...PIN_DELTA,
  };

  function selectLocation(location: Location, index: number) {
    setSelectedId(location.id);
    mapRef.current?.animateToRegion(
      {
        latitude: location.latitude,
        longitude: location.longitude,
        ...PIN_DELTA,
      },
      350,
    );
    listRef.current?.scrollToIndex({ index, animated: true });
  }

  return (
    <View className="flex-1">
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        initialRegion={initialRegion}
      >
        {locations!.map((location, index) => (
          <Marker
            key={location.id}
            coordinate={{
              latitude: location.latitude,
              longitude: location.longitude,
            }}
            title={location.name}
            pinColor={selectedId === location.id ? "#7c3aed" : undefined}
            onPress={() => selectLocation(location, index)}
          />
        ))}
      </MapView>

      <View style={{ flex: 1 }} pointerEvents="none" />

      <View className="pb-6 pt-2">
        <FlatList
          ref={listRef}
          data={locations}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: LIST_PADDING }}
          ItemSeparatorComponent={() => <View style={{ width: CARD_GAP }} />}
          keyExtractor={(item) => item.id}
          // getItemLayout lets scrollToIndex work without measuring
          getItemLayout={(_, index) => ({
            length: CARD_WIDTH,
            offset: LIST_PADDING + index * (CARD_WIDTH + CARD_GAP),
            index,
          })}
          renderItem={({ item, index }) => {
            const isSelected = selectedId === item.id;
            return (
              <TouchableOpacity
                onPress={() => selectLocation(item, index)}
                className="rounded-2xl p-4 border"
                style={{
                  width: CARD_WIDTH,
                  backgroundColor: isSelected
                    ? "#1a3a8a"
                    : "rgba(13,27,62,0.92)",
                  borderColor: isSelected ? "#7c3aed" : "rgba(255,255,255,0.1)",
                }}
              >
                <Text
                  className="text-white font-semibold text-base mb-1"
                  numberOfLines={1}
                >
                  {item.name}
                </Text>
                <Text
                  className="text-brand-muted text-sm mb-3"
                  numberOfLines={2}
                >
                  {item.description}
                </Text>
                <TouchableOpacity
                  onPress={() => router.push(`/location/${item.id}`)}
                  className="rounded-lg py-2 items-center"
                  style={{ backgroundColor: "#7c3aed" }}
                >
                  <Text className="text-white text-sm font-semibold">
                    View Details
                  </Text>
                </TouchableOpacity>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </View>
  );
}
