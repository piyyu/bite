import { Tabs } from "expo-router";
import { View } from "react-native";
import { MaterialIcons, Feather } from "@expo/vector-icons";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#160b0c", // surface-dark
          borderTopColor: "rgba(255,255,255,0.1)",
          height: 80,
          paddingBottom: 20,
          paddingTop: 10,
        },
        tabBarActiveTintColor: "#E11D48",
        tabBarInactiveTintColor: "#64748b",
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color }) => <Feather name="home" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="bookmarks" // Placeholder for now
        options={{
          href: null, // Hide from tab bar if not implemented, or specific icon
          tabBarIcon: ({ color }) => <MaterialIcons name="bookmark-border" size={28} color={color} />,
        }}
      />

      {/* Central Button Mockup - In real app, consider custom tab bar */}
      {/* For now, just a simple config to verify.
          To do a true custom floating button, we usually use a custom TabBar component or a special screen.
          I'll stick to a simple 3-tab layout or just the buttons requested.
      */}
    </Tabs>
  );
}
