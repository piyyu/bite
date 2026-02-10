import { View, Text, Image, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons, MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import { router } from "expo-router";

export default function FeedScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <View className="flex-col gap-5 px-6 mb-6 pt-4">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <View className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                <Text className="text-white font-black text-2xl italic leading-none">B</Text>
              </View>
            </View>

            <View className="flex-col items-center">
              <Text className="text-[9px] uppercase tracking-[0.2em] text-slate-500 font-bold">Delivery to</Text>
              <TouchableOpacity className="flex-row items-center gap-1">
                <Text className="font-bold text-sm text-slate-900 dark:text-white">San Francisco</Text>
                <MaterialIcons name="expand-more" size={18} color="#E11D48" />
              </TouchableOpacity>
            </View>

            <View className="w-10 h-10 rounded-full border-2 border-primary/20 p-0.5 flex-shrink-0">
              <Image
                source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuACtbDWekYnkXAdth-VK7KT5y-EvBAgp7i0ojUVnO94Wxx4JigcNKkT82VGSS_Ld8ouCOqWQA0esgPDJJSHCddtvDtEGijVcfnV4bB8qLuPCHUG6Hu_RLx9XakrUXlbt_Hy8KrxYN6pn1tW4G8LvN8i1AKMOfPbzUOzACGWd2K-__zE2l6tGh-PrZ_0Hs_9n6ewOJAJOiyIUZGcV-oomJ-u_Ao4bPes4uv7C-oSBu18Uk4JHgZZDVqgmDJfxfTtPnsEKJZ6Filj1y-G" }}
                className="w-full h-full rounded-full"
              />
            </View>
          </View>

          {/* Search Bar */}
          <View className="flex-row items-center gap-3">
            <View className="flex-1 relative flex-row items-center h-12 bg-slate-200 dark:bg-white/5 rounded-2xl px-4">
              <Feather name="search" size={20} color="#94a3b8" />
              <TextInput
                placeholder="Search dishes..."
                placeholderTextColor="#64748b"
                className="flex-1 ml-3 text-sm text-slate-900 dark:text-white"
              />
            </View>
            <TouchableOpacity className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl shadow-sm">
              <MaterialCommunityIcons name="tune-variant" size={20} color="#cbd5e1" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Swipe Card */}
        <View className="px-6 relative">
          {/* Background Cards Stack Effect */}
          <View className="absolute inset-x-10 top-6 bg-slate-300 dark:bg-white/5 rounded-3xl border border-white/5 opacity-40 h-full scale-90 translate-y-4" />
          <View className="absolute inset-x-8 top-3 bg-slate-300 dark:bg-white/10 rounded-3xl border border-white/5 opacity-70 h-full scale-95 translate-y-2" />

          {/* Main Card */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => router.push("/dish/1")}
            className="bg-white dark:bg-surface-dark rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex-col"
          >
            <View className="relative h-96 overflow-hidden">
              <Image
                source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_djUhH9X8hENcvfNBkBQINUGSpJWSwSxC8uLtAs33QAV1G4rMN5Si6920XR-2KWQn44IeyksuSmJWxT2X6Uia4C8k_-vwYxQZV5m4zCDMooHYeLKEMfk3E-YnDiQIcnOTN95WaR1zSG48kN1d1dz4io5EVFoQl24nlWg8PrWk8dFpiqUath8Mny4pVt5OrI45gm7bBbqOOlW7Q22CMaYjsXaCVnBVxWt7SS-spEDH5m6u6bMT5p-Fa5xyVzvQzRSnudkYi9LgwCq7" }}
                className="w-full h-full"
                resizeMode="cover"
              />
              <View className="absolute top-4 left-4">
                <Text className="bg-primary text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg">Chef's Choice</Text>
              </View>
              <View className="absolute inset-x-0 bottom-0 pt-32 pb-6 px-6 bg-gradient-to-t from-black/95 via-black/40 to-transparent">
                <View className="flex-col gap-1">
                  <Text className="text-3xl font-extrabold text-white leading-tight">Spicy Miso Ramen</Text>
                  <Text className="text-slate-300 text-sm font-medium">Sakura House • Japanese Fusion</Text>
                </View>
              </View>
            </View>

            {/* Info Footer */}
            <View className="p-6 bg-white dark:bg-surface-dark flex-row items-center justify-between">
              <View className="flex-row items-center gap-4">
                <View className="flex-row items-center gap-1">
                  <MaterialIcons name="star" size={18} color="#E11D48" />
                  <Text className="text-slate-900 dark:text-white text-sm font-bold">4.8</Text>
                </View>
                <View className="flex-row items-center gap-1">
                  <MaterialIcons name="schedule" size={18} color="#E11D48" />
                  <Text className="text-slate-900 dark:text-white text-sm font-bold">25 min</Text>
                </View>
                <View className="flex-row items-center gap-1">
                  <MaterialCommunityIcons name="truck-delivery-outline" size={18} color="#E11D48" />
                  <Text className="text-slate-900 dark:text-white text-sm font-bold">Free</Text>
                </View>
              </View>
              <View>
                <Text className="text-2xl font-black text-primary">$16.50</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
