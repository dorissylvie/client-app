import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { router, useLocalSearchParams } from "expo-router"; // Utiliser useLocalSearchParams pour récupérer les paramètres

const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;

export default function Dashboard() {
  const { username } = useLocalSearchParams(); // Récupérer le username des paramètres
  const handleLogout = async () => {
    try {
      const response = await fetch(`http://${ip_address}:3000/logout`, {
        method: "GET",
      });
      const data = await response.json();
      alert(data.message);
    } catch (error) {
      console.error("Erreur lors du déconnexion:", error);
    }
    router.push("/"); // Redirige vers la page de création de compte
  };

  return (
    <View className="flex-1 justify-center items-center">
      <Text className="font-bold">Bienvenue sur le Dashboard</Text>
      {username && <Text className="font-bold">Utilisateur: {username}</Text>}

      <TouchableOpacity
        className="bg-black p-4 rounded-xl"
        onPress={handleLogout}
      >
        <Text className="text-white text-center">Se déconnecter</Text>
      </TouchableOpacity>
    </View>
  );
}
