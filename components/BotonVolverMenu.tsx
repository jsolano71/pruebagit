// components/BotonVolverMenu.tsx
import React from "react";
import { Button } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function BotonVolverMenu() {
  const navigation = useNavigation<any>();

  return (
    <Button title="Volver al menú" onPress={() => navigation.navigate("Home")} />
  );
}
