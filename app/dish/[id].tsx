import { View, Text, Image, ScrollView, TouchableOpacity, StatusBar as RNStatusBar } from "react-native";
import { Link, router, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import { MaterialIcons, MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import { useState } from "react";

export default function DishDetails() {
  const { id } = useLocalSearchParams();
  const [spiceLevel, setSpiceLevel] = useState(2); // 0-3

  return (
    <View className="flex-1 bg-background-dark">
      <RNStatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Hero Image Section */}
      <View className="relative w-full h-[46vh]">
        <Image
          source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBNq-q1TgSZvq0CwQMrJTt2qZRafWqRg7Ngevbb7q3gJ75Gkn66NZhKDNQVNdQSC_9X95uE4kh3tgJ2QEeiS5QCsX0ropxvA-ezqu1jKoBXzzgMWRRuB--N86qBYx1XmtE18H4kfhnHBmar-I0HSJPsDKSvNRmAaVsN7_26SGkO0S3L9U08REMCa5FO5kIzihyvZ8LhbjzGgVxovBw97-OYCu9BvgiSS0-QdvLXLz8fRQJWcmDZWM723DpFWZyDuKXPN16eW3hrlME4" }}
          className="w-full h-full"
          resizeMode="cover"
        />
        <View className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/30 to-transparent" />

        {/* Header Actions */}
        <SafeAreaView className="absolute top-0 left-0 right-0 px-6 flex-row justify-between items-center z-10">
          <TouchableOpacity onPress={() => router.back()} activeOpacity={0.8}>
            <BlurView intensity={30} tint="dark" className="w-11 h-11 rounded-full items-center justify-center border border-white/10 overflow-hidden">
              <MaterialIcons name="chevron-left" size={28} color="white" />
            </BlurView>
          </TouchableOpacity>

          <View className="flex-row gap-3">
            <TouchableOpacity activeOpacity={0.8}>
              <BlurView intensity={30} tint="dark" className="w-11 h-11 rounded-full items-center justify-center border border-white/10 overflow-hidden">
                <MaterialIcons name="favorite-border" size={24} color="white" />
              </BlurView>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.8}>
              <BlurView intensity={30} tint="dark" className="w-11 h-11 rounded-full items-center justify-center border border-white/10 overflow-hidden">
                <Feather name="share" size={22} color="white" />
              </BlurView>
            </TouchableOpacity>
          </View>
        </SafeAreaView>

        {/* Carousel Indicators */}
        <View className="absolute bottom-12 left-1/2 -translate-x-1/2 flex-row gap-1.5">
          <View className="w-6 h-1.5 bg-white rounded-full" />
          <View className="w-1.5 h-1.5 bg-white/30 rounded-full" />
          <View className="w-1.5 h-1.5 bg-white/30 rounded-full" />
        </View>
      </View>

      {/* Content */}
      <View className="flex-1 bg-background-dark -mt-8 rounded-t-[40px] shadow-2xl shadow-black">
        <ScrollView className="flex-1 px-6 pt-10" contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
          {/* Title & Rating */}
          <View className="mb-8">
            <Text className="text-[32px] font-extrabold leading-tight text-white mb-2">Spicy Miso Ramen</Text>
            <View className="flex-row items-center gap-4">
              <View className="flex-row items-center">
                <MaterialIcons name="star" size={20} color="#E11D48" />
                <Text className="ml-1.5 text-[15px] font-bold text-white">4.8</Text>
                <Text className="ml-1 text-[13px] text-slate-500 font-medium">(1.2k+ reviews)</Text>
              </View>
              <View className="flex-row items-center">
                <MaterialIcons name="schedule" size={18} color="#94a3b8" />
                <Text className="ml-1.5 text-[14px] font-semibold text-slate-400">15-20 min</Text>
              </View>
            </View>
            <Text className="text-slate-400 text-[16px] leading-6 font-medium mt-4">
              Authentic creamy miso broth, hand-pulled wheat noodles, and our signature 12-spice BITE chili oil blend.
            </Text>
          </View>

          {/* Ingredients */}
          <View className="mb-10">
            <Text className="text-[18px] font-bold mb-5 text-white flex-row items-center">
              <View className="w-1.5 h-6 bg-primary rounded-full mr-3 shadow-sm shadow-primary" />
              Key Ingredients
            </Text>
            <View className="flex-row flex-wrap gap-3">
              {["Pork Belly", "Bamboo", "Ajitama", "Nori"].map((item, i) => (
                <View key={i} className="flex-row items-center px-4 py-2.5 rounded-2xl bg-primary/5 border border-primary/20">
                  <MaterialCommunityIcons name="food-variant" size={18} color="#E11D48" className="mr-2" />
                  <Text className="text-[14px] font-bold text-slate-200 ml-2">{item}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Spice Level */}
          <View className="mb-10 bg-surface-dark p-6 rounded-[24px] border border-white/5">
            <View className="flex-row justify-between items-center mb-8">
              <Text className="text-[18px] font-bold text-white flex-row items-center">
                <View className="w-1.5 h-6 bg-primary rounded-full mr-3" />
                Spice Level
              </Text>
              <Text className="text-primary font-extrabold text-[13px] tracking-widest uppercase bg-primary/10 px-3 py-1 rounded-full border border-primary/20">Extra Hot</Text>
            </View>
            <View className="w-full">
              <View className="h-2 bg-white/5 rounded-full w-full mb-8 relative">
                <View className="absolute left-0 w-[75%] h-2 bg-primary rounded-full shadow-lg shadow-primary/30" />
                <View className="absolute left-[75%] top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-white rounded-full border-4 border-primary shadow-xl" />
              </View>
              <View className="flex-row justify-between text-[11px]">
                <Text className="text-slate-500 font-bold uppercase text-[10px]">Mild</Text>
                <Text className="text-slate-500 font-bold uppercase text-[10px]">Medium</Text>
                <Text className="text-primary/70 font-bold uppercase text-[10px]">Hot</Text>
                <Text className="text-primary font-bold uppercase text-[10px]">Insane</Text>
              </View>
            </View>
          </View>

          {/* Nutrition */}
          <View className="mb-10">
            <Text className="text-[18px] font-bold mb-5 text-white flex-row items-center">
              <View className="w-1.5 h-6 bg-primary rounded-full mr-3" />
              Nutrition Info
            </Text>
            <View className="flex-row gap-3">
              {[
                { label: "Cals", val: "850", unit: "kcal", color: "text-primary" },
                { label: "Prot", val: "42", unit: "grams", color: "text-white" },
                { label: "Carb", val: "95", unit: "grams", color: "text-white" },
                { label: "Fat", val: "28", unit: "grams", color: "text-white" },
              ].map((n, i) => (
                <View key={i} className="flex-1 bg-surface-dark py-5 rounded-[24px] items-center border border-white/5">
                  <Text className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">{n.label}</Text>
                  <Text className={`text-[20px] font-extrabold ${n.color}`}>{n.val}</Text>
                  <Text className="text-[10px] text-slate-600 mt-1 font-bold">{n.unit}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>

        {/* Sticky Footer */}
        <View className="absolute bottom-0 inset-x-0 bg-background-dark/95 border-t border-white/5 px-6 pt-5 pb-8 z-20">
          {/* Blur effect simulated or use View background */}
          <View className="flex-row items-center justify-between gap-6">
            <View>
              <Text className="text-[12px] text-slate-400 font-bold uppercase tracking-widest mb-1">Total Price</Text>
              <Text className="text-[28px] font-extrabold text-white tracking-tight leading-none">$16.50</Text>
            </View>
            <TouchableOpacity
              onPress={() => router.push("/order/confirmed")}
              className="flex-1 h-16 bg-primary rounded-[22px] flex-row items-center justify-center gap-3 shadow-lg shadow-primary/40 active:scale-95"
            >
              <MaterialIcons name="shopping-bag" size={24} color="white" />
              <Text className="text-white font-extrabold text-[17px]">Order Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
