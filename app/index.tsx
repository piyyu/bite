import { View, Text, Image, TouchableOpacity } from "react-native";
import { Link, router } from "expo-router";
import Svg, { Path } from "react-native-svg";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LaunchScreen() {
  return (
    <View className="flex-1 bg-deep-charcoal relative">
      {/* Background Image */}
      <View className="absolute inset-0">
        <Image
          source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1FAS3RmG49Vp-KxK4JmlR4Ln5ny7OXg1DyCwRKmFEALCGGf1NKc_Xrf9wfc4JC_RcS3VYf67sytuAxKBEpX7XdhjQ9e7SKy4VSYKm3MXtoEOxdxKo4FXEDCqWQ4P80edRfSmmtdq8yhSxwanSy_5UVLzIeXcBBv8b8BZaxBSzg2pSsEDuxGaP4M1AXSMwJqxSgsZzEzcr0ZiR4WHO2WlxsRYHszkK3rKR-NvI5UBWLJwqJFJ86alsQuy0YgzxaO14dCNy9RxaEFt4" }}
          className="w-full h-full opacity-10"
          resizeMode="cover"
        />
        <View className="absolute inset-0 bg-deep-charcoal opacity-80" />
      </View>

      <SafeAreaView className="flex-1 justify-between items-center px-6 py-12">
        <View className="flex-1 justify-center items-center w-full">
          {/* Logo Glow */}
          <View className="relative mb-10 items-center justify-center">
            <View className="absolute w-32 h-32 bg-primary/20 rounded-full blur-3xl scale-150" />
            <View className="w-32 h-32 items-center justify-center">
              <Svg width={80} height={80} viewBox="0 0 80 80" fill="none">
                <Path d="M25 15C45 15 65 25 65 40C65 48 55 52 45 52H25V15Z" stroke="#E11D48" strokeWidth={8} strokeLinecap="round" />
                <Path d="M25 40C50 40 65 48 65 60C65 72 45 78 25 78V40Z" stroke="#E11D48" strokeWidth={8} strokeLinecap="round" />
                <Path d="M25 15V78" stroke="#E11D48" strokeWidth={8} strokeLinecap="round" />
              </Svg>
            </View>
          </View>

          {/* Title */}
          <View className="items-center">
            <Text className="text-7xl font-extrabold text-white tracking-tighter uppercase italic text-center">
              BITE
            </Text>
            <Text className="mt-4 text-xs font-bold text-white/30 tracking-[0.4em] uppercase text-center">
              Discover • Swipe • Order
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="w-full items-center gap-6">
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.replace("/(tabs)")}
            className="w-full max-w-sm h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/40 border border-white/10"
          >
            <Text className="text-white text-lg font-bold tracking-tight">Get Started</Text>
          </TouchableOpacity>

          <View className="flex-row items-center gap-2">
            <Text className="text-white/40 text-[13px] font-medium">Already have an account?</Text>
            <TouchableOpacity>
              <Text className="text-white/60 font-bold text-[13px] border-b border-transparent hover:border-primary/50">Sign In</Text>
            </TouchableOpacity>
          </View>

          <View className="h-1.5 w-32 bg-white/10 rounded-full mt-4" />
        </View>
      </SafeAreaView>
    </View>
  );
}
