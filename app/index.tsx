import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";
import { useNavigation, Link } from "expo-router";
import { logo } from "@/constants/logo";

export default function PageBienvenu() {
  const navigation = useNavigation();
  return (

    <View className='h-full bg-primary justify-start items-center'>
      <View className=' h-80 mt-16 bg-slate-400/10 w-[80%] justify-center items-center'>
        <Image source={logo} className="w-40 h-40" />
      </View>
      <Text className="text-2xl p-4 my-3 text-white text-center">
        "Bienvenue dans notre application de gestion de vente de maison !
      </Text>
      <Text className=' text-slate-300 p-5 text-center'>
        Simplifiez vos transactions immobilières avec notre plateforme intuitive, où vous pouvez gérer et finaliser vos ventes en toute sérénité. Profitez d'une expérience fluide et optimisée pour concrétiser vos projets immobiliers en toute confiance."
      </Text>
      <Link href='/signIn' className='bg-[#D9B23C] px-5 py-2 rounded-lg justify-center items-center '>
        <Text className='text-white font-copse text-xl font-bold'>Commencez</Text>
      </Link>
    </View>
  );
}
