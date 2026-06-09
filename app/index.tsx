import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function LandingScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-brand-bg">
      {/* Background glow — LinearGradient is native, must use style */}
      <LinearGradient
        colors={["#1a3a8a", "#0d1b3e"]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />

      <View className="flex-1 items-center justify-center px-8 gap-4">
        {/* Icon badge */}
        <View className="w-20 h-20 rounded-3xl bg-brand-surface-light items-center justify-center mb-2 border border-white/10">
          <Ionicons name="location" size={36} color="#a855f7" />
        </View>

        <Text className="text-4xl font-bold text-white text-center -tracking-tight">
          Explore Places
        </Text>

        <Text className="text-base text-brand-muted text-center leading-6">
          Discover locations around you.{"\n"}Tap any pin to learn more.
        </Text>

        {/* CTA — gradient button, layout props must go on LinearGradient via style */}
        <TouchableOpacity onPress={() => router.push("/map")} activeOpacity={0.85} className="mt-2">
          <LinearGradient
            colors={["#7c3aed", "#a855f7"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 32, paddingVertical: 16, borderRadius: 14 }}
          >
            <Text className="text-white text-lg font-semibold">Open Map</Text>
            <Ionicons name="arrow-forward" size={18} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>

        <Text className="text-xs text-brand-muted opacity-70 mt-1">
          20 locations · Live data
        </Text>
      </View>
    </View>
  );
}
