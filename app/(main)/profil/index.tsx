import { View, Text, TextInput, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import { Link, router } from "expo-router";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;

export default function PageProfil() {
  const navigation = useNavigation();
  const [email, setEmail] = useState<string | null>(null); // État pour l'email
  const [username, setUsername] = useState<string | null>(null); // État pour le nom d'utilisateur
  const [region, setRegion] = useState<string | null>(null); // État pour la région
  const [adresse, setAdresse] = useState<string | null>(null); // État pour l'adresse
  const [contact, setContact] = useState<string | null>(null); // État pour le contact
  const [password, setPassword] = useState<string | null>(null); // État pour le password
  const [id, setId] = useState<number | null>(null);

  useEffect(() => {
    const fetchUsername = async () => {
      const storedUsername = await AsyncStorage.getItem("username");
      setUsername(storedUsername);
    };
    fetchUsername();
  }, []);

  useEffect(() => {
    const fetchUserInfo = async () => {
      if (username) {
        // Vérifiez que le username est disponible
        try {
          const response = await fetch(`http://${ip_address}:3000/user`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ username }), // Utilisez le username dans le corps de la requête
          });

          if (!response.ok) {
            throw new Error(
              "Erreur lors de la récupération des informations de l'utilisateur",
            );
          }

          const data = await response.json();
          if (data) {
            // Vérifiez que les données ne sont pas nulles
            setEmail(data.email); // Mettez à jour l'état avec l'email récupéré
            setUsername(data.username); // Mettez à jour l'état avec le nom d'utilisateur récupéré
            setRegion(data.region); // Mettez à jour l'état avec la région récupérée
            setAdresse(data.adresse); // Mettez à jour l'état avec l'adresse récupérée
            setId(data.id);
            setContact(data.contact); // Mettez à jour l'état avec le contact récupéré
            setPassword(data.password); // Mettez à jour l'état avec le mot de passe récupéré
          } else {
            // console.error("Aucune donnée reçue");
          }
        } catch (error) {
          console.error(error);
        }
      }
    };

    fetchUserInfo();
  }, [username]);

  const handleSubmit = async () => {
    if (id === null) {
      console.error("ID de l'utilisateur manquant");
      return; // Assurez-vous que l'ID est disponible avant d'envoyer la requête
    }
    try {
      const response = await fetch(
        `http://${ip_address}:3000/updateUser/${id}`,
        {
          method: "PUT", // Utilisez la méthode PUT pour mettre à jour les informations
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            email,
            region,
            adresse,
            contact,
            password,
          }), // Incluez le mot de passe dans la mise à jour
        },
      );

      if (!response.ok) {
        throw new Error(
          "Erreur lors de la mise à jour des informations de l'utilisateur",
        );
      }

      // Optionnel : gérer la réponse si nécessaire
      const data = await response.json();
      console.log("Informations mises à jour :", data);

      // Mettre à jour AsyncStorage avec le nouveau username
      await AsyncStorage.setItem("username", username || ""); // Utilisez une chaîne vide si username est null
      alert("Informations mises à jour avec succès !");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <View className="bg-gray-50 flex-1">
        <View className="bg-[#0d0117] flex h-1/4  rounded-br-[50px] rounded-bl-[50px]">
          <View className="flex-row items-center justify-center mt-10">
            <TouchableOpacity
              // onPress={() => navigation.navigate("accueil")}
              onPress={() => router.push("/accueil")}
              className="absolute left-1"
            >
              <Icon name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
          </View>
          <View className="relative top-0 items-center">
            <Icon name="account-circle" size={100} color="white" />
          </View>
          <Text className="text-white font-bold text-xl ml-2 self-center ">
            {username ? username : "Invité"}
          </Text>
          <Text className="font-semibold text-xs ml-2 self-center text-gray-50 absolute bottom-1">
            {email}
          </Text>
        </View>

        <View className="flex-1 items-center rounded-tl-[100px] bg-gray-50">
          <View className="w-full p-4">
            <View className="mt-1">
              <TextInput
                className="shadow-sm bg-white p-3 rounded-xl mt-4 pl-10"
                placeholder="Username"
                value={username || ""} // Affichez le nom d'utilisateur récupéré
                onChangeText={setUsername} // Mettez à jour le nom d'utilisateur
              />
              <View className="absolute left-3 top-[32px]">
                <Icon name="account-circle" color="gray" size={22} />
              </View>
            </View>

            <View className="mt-5">
              <TextInput
                className="p-3 rounded-xl shadow-sm bg-white pl-10"
                placeholder="Email"
                value={email || ""} // Affichez l'email récupéré
                onChangeText={setEmail} // Mettez à jour l'email
              />
              <View className="absolute left-3 top-[15px]">
                <Icon name="mail" color="gray" size={22} />
              </View>
            </View>

            {/* <View className="mt-5">
              <TextInput
                className="p-3 rounded-xl shadow-sm bg-white pl-10"
                placeholder="Password"
                value={password || ""} // Affichez le mot de passe récupéré
                onChangeText={setPassword} // Mettez à jour du mot de passe
              />
              <View className="absolute left-3 top-[15px]">
                <Icon name="lock" color="gray" size={22} />
              </View>
            </View> */}

            <View className="relative">
              <TextInput
                className="shadow-sm bg-white p-3 rounded-xl mt-4 pl-10"
                placeholder="Region"
                value={region || ""} // Affichez la région récupérée
                onChangeText={setRegion} // Mettez à jour la région
              />
              <TouchableOpacity className="absolute left-3 top-[30px]">
                <Icon name="location-on" size={22} color="gray" />
              </TouchableOpacity>
            </View>

            <View className="relative">
              <TextInput
                className="shadow-sm bg-white p-3 rounded-xl mt-4 pl-10"
                placeholder="Adresse"
                value={adresse || ""} // Affichez l'adresse récupérée
                onChangeText={setAdresse} // Mettez à jour l'adresse
              />
              <TouchableOpacity className="absolute left-3 top-[30px]">
                <Icon name="home" size={22} color="gray" />
              </TouchableOpacity>
            </View>

            <View className="relative">
              <TextInput
                className="shadow-sm bg-white p-3 rounded-xl mt-4 pl-10"
                placeholder="Contact"
                value={contact || ""} // Affichez le contact récupéré
                onChangeText={setContact} // Mettez à jour le contact
              />
              <TouchableOpacity className="absolute left-3 top-[30px]">
                <Icon name="phone" size={22} color="gray" />
              </TouchableOpacity>
            </View>
          </View>
          <TouchableOpacity className="mt-2 w-full p-4" onPress={handleSubmit}>
            <Text className="text-center text-white p-3 rounded-xl bg-black font-bold">
              Valider
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}
