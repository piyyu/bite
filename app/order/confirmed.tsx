import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import Svg, { Path } from "react-native-svg";

export default function OrderConfirmed() {
  return (
    <SafeAreaView className="flex-1 bg-background-dark">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Status Header */}
        <View className="items-center pt-8 pb-8 px-6">
          <View className="relative mb-6">
            <View className="w-24 h-24 bg-primary rounded-[30px] items-center justify-center shadow-2xl shadow-primary/50">
              <MaterialIcons name="check-circle" size={48} color="white" />
            </View>
          </View>
          <Text className="text-3xl font-extrabold text-white mb-2 tracking-tight">Order Confirmed</Text>
          <Text className="text-slate-400 font-medium">Preparing your signature BITE experience.</Text>
        </View>

        {/* Map Section */}
        <View className="px-6 mb-8">
          <View className="w-full h-80 bg-[#0E0E10] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-lg relative">
            <Image
              source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_U_-tX0iqUS4y_eZC0tw3A8DWxKvjMRt9QZwPozaaq_yjfskpHzDiU2JvFUeydnTtxv8a3UHOPibKJPehDuYF7vGgyzpFiXTzpvgzIV98yGLcI5vfYpl26M6wHlygmXXcVw4yW6Q68kBTnYdfDVZOgXhsSZKJMU0AbbQ9FmLDmy87NIjLTCZ-owFVFYEv1reMSJa1_hj-zT2xtVji-OYCWeNCJMics0QWkTBPRhx5UNrHfL336OC03XJo_gBFCoPzMz2xw-5a5Nky" }}
              className="w-full h-full opacity-30"
            />

            {/* SVG Path Overlay - simplified curve */}
            <Svg className="absolute inset-0" viewBox="0 0 300 300">
              <Path d="M 60 80 Q 80 150, 150 160 T 240 240" fill="none" stroke="#E11D48" strokeWidth="4" strokeDasharray="5, 5" />
            </Svg>

            {/* Markers */}
            <View className="absolute top-[65px] left-[45px] items-center">
              <View className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-lg">
                <MaterialIcons name="restaurant" size={20} color="#E11D48" />
              </View>
              <View className="mt-2 px-3 py-1 bg-black/90 rounded-lg border border-white/10">
                <Text className="text-[9px] font-extrabold text-white uppercase tracking-widest">Sakura House</Text>
              </View>
            </View>
            <View className="absolute bottom-[45px] right-[45px] items-center">
              <View className="w-12 h-12 bg-primary rounded-full items-center justify-center shadow-lg shadow-primary/60 border-4 border-primary/20">
                <MaterialIcons name="person-pin-circle" size={24} color="white" />
              </View>
              <View className="mt-2 px-3 py-1 bg-primary rounded-lg shadow-lg">
                <Text className="text-[9px] font-extrabold text-white uppercase tracking-widest">Home</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Tracking Timeline */}
        <View className="px-6 mb-8">
          <View className="bg-surface-dark border border-white/10 rounded-3xl p-6 shadow-xl">
            <View className="flex-row items-center justify-between mb-8">
              <View>
                <Text className="text-[10px] uppercase tracking-[0.2em] text-primary font-black mb-1">Estimated Delivery</Text>
                <View className="flex-row items-baseline gap-1">
                  <Text className="text-4xl font-black text-white tracking-tighter">24</Text>
                  <Text className="text-sm font-bold text-slate-500 uppercase">Mins</Text>
                </View>
              </View>
              <View className="w-14 h-14 bg-primary/10 rounded-2xl items-center justify-center border border-primary/20">
                <MaterialIcons name="restaurant" size={32} color="#E11D48" />
              </View>
            </View>

            {/* Progress Bar */}
            <View className="relative h-12 flex-row justify-between pt-2">
              <View className="absolute top-2 left-0 w-full h-0.5 bg-white/5" />
              <View className="absolute top-2 left-0 w-1/3 h-0.5 bg-primary" />

              {[
                { label: "Placed", active: true },
                { label: "Preparing", active: true },
                { label: "On Way", active: false },
                { label: "Delivered", active: false }
              ].map((step, i) => (
                <View key={i} className="flex-col items-center gap-3 z-10 w-12">
                  <View className={`w-4 h-4 rounded-full ${step.active ? 'bg-primary ring-4 ring-primary/30' : 'bg-white/10'}`} />
                  <Text className={`text-[10px] font-bold uppercase tracking-tighter ${step.active ? 'text-white' : 'text-slate-600'}`}>{step.label}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Order Details */}
        <View className="px-6 pb-6">
          <View className="flex-row items-center justify-between mb-5">
            <Text className="text-lg font-black text-white tracking-tight">Order Details</Text>
            <Text className="text-[10px] text-white font-black px-3 py-1 bg-white/10 rounded-full tracking-widest">#BK-5021</Text>
          </View>
          <View className="bg-surface-dark/40 border border-white/5 rounded-3xl p-5 gap-5">
            <View className="flex-row gap-4">
              <Image source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYMuepwyqolQhq0KFP5Spabm1uVOky6QI0l2AibLR8SazKkZvT1sNIShNnnPzyMqREnileUVIpLOouNAMw6Nzw0uw2qqVlii-EG_ye1ajA_PlNLzvMenkJARPjNyFaqDOLZSkZd4y_BS719_t4gm_X8Gntdnwjmh9YQI3e_5RDNEPP2eG4VSr1x7liZXp-qNzYhHJtyK-ljBuqRrQVbcxRagRYof80rigy77IdgAqrg3zynLNJ2BBdVPLOXeYMtC5S3B6gqqvAIIat" }} className="w-16 h-16 rounded-2xl bg-white/5" />
              <View className="flex-1">
                <View className="flex-row justify-between">
                  <Text className="text-white font-bold text-sm">Signature Dragon Roll</Text>
                  <Text className="text-white font-black text-sm">$18.50</Text>
                </View>
                <Text className="text-slate-500 text-[11px] font-medium mt-1">1x • Extra Ginger</Text>
              </View>
            </View>
          </View>
        </View>

      </ScrollView>

      {/* Footer Actions */}
      <View className="absolute bottom-0 inset-x-0 bg-background-dark/95 border-t border-white/5 px-6 pt-4 pb-8">
        <TouchableOpacity className="w-full bg-primary h-14 rounded-2xl flex-row items-center justify-center gap-2 shadow-lg shadow-primary/40 mb-4">
          <MaterialCommunityIcons name="map-marker-radius" size={24} color="white" />
          <Text className="text-white font-black uppercase tracking-widest text-sm">Track Live Map</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/(tabs)")}>
          <Text className="text-center text-slate-600 text-[10px] font-black uppercase tracking-[0.25em]">Back to Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
