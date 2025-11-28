
import React from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";
import ButtonPrimary from "../components/ButtonPrimary";

type NavProp = NativeStackNavigationProp<RootStackParamList, "Welcome">;

export default function WelcomeScreen() {
  const navigation = useNavigation<NavProp>();

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate("Login")}>
        <Text style={styles.loginText}>Iniciar sesión</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <View style={styles.left}>
          <Text style={styles.title}>Analisa el patrón{"\n"}de tus gastos</Text>

          <ButtonPrimary title="EMPEZAR GRATIS" onPress={() => navigation.navigate("Login")} />
        </View>

        <Image source={require("../assets/phone.png")} style={styles.image} resizeMode="contain" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 40, paddingHorizontal: 20, backgroundColor: "#fff" },
  loginButton: { alignSelf: "flex-end", marginBottom: 10 },
  loginText: { fontSize: 14, color: "#666" },
  content: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  left: { flex: 1, paddingRight: 20 },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 20 },
  image: { width: 150, height: 260 },
});
