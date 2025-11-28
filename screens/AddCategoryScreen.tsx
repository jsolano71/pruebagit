import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { categories } from "../data/categories";

export default function AddCategoryScreen({ navigation }: any) {
  const [nombre, setNombre] = useState("");

  const guardarCategoria = () => {
    if (nombre.trim() === "") return;

    categories.push({
      id: Date.now().toString(),
      nombre,
    });

    navigation.navigate("Categories");
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>Nueva Categoría</Text>

      <TextInput
        placeholder="Nombre de la categoría"
        style={{ borderWidth: 1, padding: 10, marginBottom: 15 }}
        value={nombre}
        onChangeText={setNombre}
      />

      <Button title="Guardar Categoría" onPress={guardarCategoria} />
    </View>
  );
}
