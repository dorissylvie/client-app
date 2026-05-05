import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useRoute, RouteProp, useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import Icon from "react-native-vector-icons/MaterialIcons";
const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;

type RouteParams = {
  signUpTwo: {
    email: string;
    username: string;
    password: string;
  };
};

export default function StepTwoScreen() {
  const route = useRoute<RouteProp<RouteParams, "signUpTwo">>();
  const navigation = useNavigation();
  const { email, username, password } = route.params;
  const [region, setRegion] = useState("");
  const [adresse, setAdresse] = useState("");
  const [contact, setContact] = useState("");
  const [errors, setErrors] = useState({
    region: "",
    adresse: "",
    contact: "",
  });
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false); // État pour gérer le chargement

  const handleRegister = async () => {
    setLoading(true); // Démarrer le chargement
    // Validation des champs
    let valid = true;
    const newErrors = { region: "", adresse: "", contact: "" };

    if (!region) {
      newErrors.region = "* La région est requise.";
      valid = false;
    }
    if (!adresse) {
      newErrors.adresse = "* L'adresse est requise.";
      valid = false;
    }
    if (!contact) {
      newErrors.contact = "* Le contact est requis.";
      valid = false;
    }

    setErrors(newErrors);

    if (!valid) {
      setLoading(false); // Arrêter le chargement si les champs ne sont pas valides
      return;
    }

    try {
      const response = await fetch(`http://${ip_address}:3000/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          username,
          password,
          region,
          adresse,
          contact,
        }),
      });

      const data = await response.json();
      if (response.status === 200) {
        alert("Inscription réussie");
        router.push({
          pathname: "/signIn",
        });
      } else {
        setServerError(data.message || "Erreur lors de l'inscription");
      }
    } catch (error) {
      console.error(error);
      setServerError("Erreur lors de l'inscription");
    } finally {
      setLoading(false); // Arrêter le chargement
    }
  };

  return (
    <>
      <View className="bg-primary flex-1">
        <View className="bg-primary flex h-1/6 justify-center rounded-br-[100px]">
          <View className="flex-row items-center justify-center">
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              className="absolute left-1"
            >
              <Icon name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
            <Text className="text-white font-bold text-xl ml-2 self-center ">
              Créer un compte
            </Text>
          </View>
        </View>
        <View className="flex-1 rounded-tl-[100px] items-center bg-gray-50">
          <View className="items-center mt-20 flex-row">
            <Icon name="looks-one" size={40} color="black" />
            <View
              style={{
                width: 40,
                height: 2,
                backgroundColor: "black",
                marginHorizontal: 10,
              }}
            />
            <Icon name="looks-two" size={40} color="black" />
          </View>
          <View className="w-full p-4">
            <View className="mt-[40px]">
              <TextInput
                className="p-2 rounded-xl bg-white shadow-sm"
                placeholder="Région"
                value={region}
                onChangeText={setRegion}
              />
              {errors.region ? (
                <Text className="text-red-500 mx-3 mt-1">{errors.region}</Text>
              ) : null}
              <View className="absolute right-6 top-2">
                <Icon name="location-on" color="gray" size={22} />
              </View>
            </View>

            <View>
              <TextInput
                className="p-2 rounded-xl mt-4 bg-white shadow-sm"
                placeholder="Adresse"
                value={adresse}
                onChangeText={setAdresse}
              />
              {errors.adresse ? (
                <Text className="text-red-500 mx-3 mt-1">{errors.adresse}</Text>
              ) : null}
              <View className="absolute right-6 top-7">
                <Icon name="home" color="gray" size={22} />
              </View>
            </View>

            <View>
              <TextInput
                className="p-2 rounded-xl mt-4 bg-white shadow-sm"
                placeholder="Contact"
                value={contact}
                onChangeText={setContact}
              />
              {errors.contact ? (
                <Text className="text-red-500 mx-3 mt-1">{errors.contact}</Text>
              ) : null}
              <View className="absolute right-6 top-7">
                <Icon name="phone" color="gray" size={22} />
              </View>
            </View>

            {serverError ? (
              <Text className="text-red-500 text-center mt-4">
                {serverError}
              </Text>
            ) : null}

            <TouchableOpacity
              className="bg-primary p-4 rounded-xl shadow-sm mt-10"
              onPress={handleRegister}
              disabled={loading} // Désactiver le bouton pendant le chargement
            >
              {loading ? ( // Afficher l'animation de chargement
                <ActivityIndicator size="small" color="#ffffff" />
              ) : (
                <Text className="text-white text-center font-bold">
                  S'inscrire
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </>
  );
}
