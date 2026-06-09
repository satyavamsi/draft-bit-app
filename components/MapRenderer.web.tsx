import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
} from "react-native";
import type { Location } from "../types/location";

// Leaflet resolves icon images at runtime using paths that break in bundlers.
// CDN URLs sidestep the issue without needing extra asset configuration.
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const CARD_WIDTH = 220;
const CARD_HEIGHT = 130;

interface Props {
  locations: Location[];
}

export default function MapRenderer({ locations }: Props) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const center: [number, number] = [locations[0].latitude, locations[0].longitude];

  return (
    <View style={StyleSheet.absoluteFill}>
      <MapContainer center={center} zoom={4} style={{ width: "100%", height: "100%" }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        {locations.map((location) => (
          <Marker key={location.id} position={[location.latitude, location.longitude]}>
            <Popup>
              <strong>{location.name}</strong>
              <br />
              <span style={{ fontSize: 13, color: "#555" }}>{location.description}</span>
              <br />
              <button
                onClick={() => router.push(`/location/${location.id}`)}
                style={{
                  marginTop: 8,
                  padding: "6px 14px",
                  background: "#7c3aed",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                View Details
              </button>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Cards overlay — zIndex sits above Leaflet's tile layers */}
      <View style={{ position: "absolute", bottom: 24, left: 0, right: 0, zIndex: 1000 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
        >
          {locations.map((item) => {
            const isSelected = selectedId === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => setSelectedId(item.id)}
                className="rounded-2xl p-4 border"
                style={{
                  width: CARD_WIDTH,
                  height: CARD_HEIGHT,
                  backgroundColor: isSelected ? "#1a3a8a" : "rgba(13,27,62,0.92)",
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
          })}
        </ScrollView>
      </View>
    </View>
  );
}
