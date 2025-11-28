import React, { useState } from "react";
import { View, Text, Button, Alert, SafeAreaView } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";
import InputField from "../components/InputField";
import authService from "../services/authService"; 

type NavProp = NativeStackNavigationProp<RootStackParamList, "Login">;

export default function LoginScreen() {
  const navigation = useNavigation<NavProp>();
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");

  const handleLogin = () => {
    if (!usuario.trim() || !contrasena.trim()) {
      Alert.alert("Error", "Ingresa usuario y contraseña.");
      return;
    }

    const isLoggedIn = authService.login(usuario, contrasena);

    if (isLoggedIn) {
      navigation.navigate("Home");
    } else {
      Alert.alert("Error", "Usuario o contraseña incorrectos.");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
        <Text style={{ fontSize: 26, fontWeight: "700", marginBottom: 12 }}>Iniciar sesión</Text>

        <InputField
          placeholder="Usuario"
          value={usuario}
          onChangeText={setUsuario}
          autoCapitalize="none"
        />
        <InputField
          placeholder="Contraseña"
          secureTextEntry
          value={contrasena}
          onChangeText={setContrasena}
        />

        <Button title="Ingresar" onPress={handleLogin} />
      </View>
    </SafeAreaView>
  );
}
