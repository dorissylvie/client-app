import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Image
} from "react-native";
import { useState } from "react";
import { Link, useRouter } from "expo-router"; // Utiliser useRouter pour la navigation
import Icon from "react-native-vector-icons/MaterialIcons";
import { useRoute } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { logo } from "@/constants/logo";
const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;

export default function PageIndex() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState(false);
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null); // État pour l'erreur du serveur
  const router = useRouter(); // Utiliser useRouter
  const [loading, setLoading] = useState(false); // État pour gérer le chargement

  const handleLogin = async () => {
    setLoading(true); // Démarrer le chargement
    let valid = true;
    if (!username) {
      setUsernameError("* Le nom d'utilisateur est requis.");
      valid = false;
    } else {
      setUsernameError(null);
    }

    if (!password) {
      setPasswordError("* Le mot de passe est requis.");
      valid = false;
    } else {
      setPasswordError(null);
    }

    if (!valid) return;

    try {
      const response = await fetch(`http://${ip_address}:3000/auth`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      // Vérifiez le type de contenu de la réponse
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.indexOf("application/json") !== -1) {
        const data = await response.json();
        if (response.status === 200) {
          // Stocker le nom d'utilisateur dans le stockage local
          await AsyncStorage.setItem("username", username);
          router.push("/accueil");
        } else {
          // Affiche le message d'erreur du serveur
        }
      } else {
        setServerError("* Nom d'utilisateur ou mot de passe incorrectes.");
      }
    } catch (error) {
      console.error("Erreur de connexion:", error);
    } finally {
      setLoading(false); // Arrêter le chargement
    }
  };

  const handleSignUp = () => {
    router.push("/signUpOne"); // Redirige vers la page de création de compte étape 1
  };

  return (
    <>
      <View className="bg-primary flex-1">
        <View className="bg-primary flex h-1/4 justify-center rounded-br-[100px]">
          <View className="items-center">
            <Image source={logo} className="w-24 h-24" />
          </View>
        </View>

        <View className="flex-1 bg-gray-50 rounded-tl-[100px]">
          <View className="items-center mt-20">
            <Text className="font-bold text-2xl text-primary">Se connecter</Text>
          </View>

          <View className="p-4 w-full max-w-md mt-[40px]">
            <View>
              <TextInput
                className="p-2 mb-4 rounded-xl bg-white shadow-sm"
                placeholder="Username"
                value={username}
                onChangeText={setUsername}
              />
              {usernameError && (
                <View>
                  <Text className="text-red-500 mx-3 mb-2 font-semibold">
                    {usernameError}
                  </Text>
                </View>
              )}
              <View className="absolute right-3 top-3">
                <Icon name="account-circle" color="gray" size={22} />
              </View>
            </View>

            <View className="relative">
              <TextInput
                className="p-2 mb-4 rounded-xl bg-white shadow-sm"
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              {passwordError && (
                <View>
                  <Text className="text-red-500 mx-3 mb-2 font-semibold">
                    {passwordError}
                  </Text>
                </View>
              )}
              <TouchableOpacity
                className="absolute right-3 top-3"
                onPress={() => setShowPassword(!showPassword)}
              >
                <Icon
                  name={showPassword ? "visibility" : "visibility-off"}
                  size={22}
                  color="gray"
                />
              </TouchableOpacity>
            </View>
            {serverError && ( // Affiche l'erreur du serveur
              <Text className="text-red-500 mx-3 mb-2 mt-1 font-semibold">
                {serverError}
              </Text>
            )}

            <TouchableOpacity
              className="bg-primary p-4 rounded-xl shadow-sm"
              onPress={handleLogin}
              disabled={loading} // Désactiver le bouton pendant le chargement
            >
              {loading ? ( // Afficher l'animation de chargement
                <ActivityIndicator size="small" color="#ffffff" />
              ) : (
                <Text className="text-white text-center font-bold">
                  Se connecter
                </Text>
              )}
            </TouchableOpacity>

            <View className="mt-32 items-center">
              <Text className="font-bold">
                Pas encore de compte?{" "}
                <Text
                  className="text-[#D9B23C] text-lg font-bold"
                  onPress={handleSignUp}
                >
                  S'inscrire
                </Text>
              </Text>
            </View>
          </View>
        </View>
      </View>
    </>
  );
}
