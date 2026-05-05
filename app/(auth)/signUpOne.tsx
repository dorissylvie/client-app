import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { Link } from "expo-router";

export default function StepOneScreen() {
  const navigation = useNavigation<NavigationProp<any>>();

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ email: "", username: "", password: "" });

  const handleNext = () => {
    // Validation des champs
    let valid = true;
    const newErrors = { email: "", username: "", password: "" };

    if (!email) {
      newErrors.email = "* L'email est requis.";
      valid = false;
    }
    if (!username) {
      newErrors.username = "* Le nom d'utilisateur est requis.";
      valid = false;
    }
    if (!password) {
      newErrors.password = "* Le mot de passe est requis.";
      valid = false;
    }

    setErrors(newErrors);

    if (valid) {
      navigation.navigate("signUpTwo", { email, username, password });
    }
  };

  return (
    <>
      <View className="bg-primary flex-1">
        <View className="bg-primary flex h-1/6 justify-center rounded-br-[100px]">
          <View className="flex-row items-center justify-center">
            <TouchableOpacity onPress={() => navigation.goBack()} className="absolute left-1">
              <Icon name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
            <Text className="text-white font-bold text-xl ml-2 self-center ">
              Créer un compte
            </Text>
          </View>
        </View>

        <View className="flex-1 items-center rounded-tl-[100px] bg-gray-50">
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
            <Icon name="looks-two" size={40} color="gray" />
          </View>

          <View className="w-full p-4">
            <View className=" mt-[40px]">
              <TextInput
                className="p-3 rounded-xl shadow-sm bg-white"
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
              />
              {errors.email ? <Text className="text-red-500 mx-3 mt-1">{errors.email}</Text> : null}
              <View className="absolute right-3 top-3">
                <Icon name="mail" color="gray" size={22} />
              </View>
            </View>

            <View className="">
              <TextInput
                className="shadow-sm bg-white p-3 rounded-xl mt-4"
                placeholder="Username"
                value={username}
                onChangeText={setUsername}
              />
              {errors.username ? <Text className="text-red-500 mx-3 mt-1">{errors.username}</Text> : null}
              <View className="absolute right-3 top-8">
                <Icon name="account-circle" color="gray" size={22} />
              </View>
            </View>

            <View className="relative">
              <TextInput
                className="shadow-sm bg-white p-3 rounded-xl mt-4"
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              {errors.password ? <Text className="text-red-500 mx-3 mt-1">{errors.password}</Text> : null}
              <TouchableOpacity
                className="absolute right-3 top-7"
                onPress={() => setShowPassword(!showPassword)}
              >
                <Icon
                  name={showPassword ? "visibility" : "visibility-off"}
                  size={22}
                  color="gray"
                />
              </TouchableOpacity>
            </View>
          </View>
          <TouchableOpacity
            className="mt-4 w-full p-4"
            onPress={handleNext}
          >
            <Text className="text-center text-white p-3 rounded-xl bg-primary font-bold">
              Suivant
            </Text>
            <View className="absolute top-7 right-32">
              <Icon name="arrow-forward" size={22} color="white" />
            </View>
          </TouchableOpacity>

          <View className="mt-20">
            <Text className="font-bold">
              Vous avez déjà un compte?{" "}
              <Link href="/signIn" className="">
                <Text className="text-[#D9B23C] text-lg">Se connecter</Text>
              </Link>
            </Text>
          </View>
        </View>
      </View>
    </>
  );
}