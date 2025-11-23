import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Image,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";


const LoginForm: React.FC = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    router.replace("/(tabs)");
  };

  return (
    <View className="flex-1 bg-primary">
      {/* Background image */}
      <Image
        source={images.bg}
        className="absolute w-full h-full"
        resizeMode="cover"
      />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        className="px-5"
      >
        {/* Logo */}
        <View className="items-center mb-10">
          <Image source={icons.logo} className="w-16 h-14" resizeMode="contain" />
        </View>

        {/* Title */}
        <Text className="text-center text-2xl font-bold text-white mb-6">
          Bem‑vindo de volta
        </Text>

        {/* Email input */}
        <View className="mb-4">
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            placeholderTextColor="#A8B5DB"
            autoCapitalize="none"
            keyboardType="email-address"
            className="bg-dark-200 text-white rounded-xl px-4 py-3"
          />
        </View>

        {/* Password input */}
        <View className="mb-6">
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Senha"
            placeholderTextColor="#A8B5DB"
            secureTextEntry
            className="bg-dark-200 text-white rounded-xl px-4 py-3"
          />
        </View>

        {/* Login button */}
        <TouchableOpacity
          onPress={handleLogin}
          activeOpacity={0.8}
          className="bg-accent rounded-xl py-3"
        >
          <Text className="text-center text-primary font-semibold text-base">
            Entrar
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default LoginForm;