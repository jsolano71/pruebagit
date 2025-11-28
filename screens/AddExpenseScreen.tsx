import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { expenses } from "../data/expenses";
import { categories } from "../data/categories";
import BotonVolverMenu from "../components/BotonVolverMenu";
import useToggle from "../hooks/useToggle"; // <-- importamos el hook

export default function AddExpenseScreen({ navigation }: any) {
  const [titulo, setTitulo] = useState("");
  const [monto, setMonto] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>(
    categories.length > 0 ? categories[0].id : ""
  );

  const { value: showError, toggle: toggleError } = useToggle(false); // <-- usamos useToggle

  const guardarGasto = () => {
    if (!titulo || !monto || !selectedCategory) {
      toggleError(); 
      return;
    }

    expenses.push({
      id: Date.now().toString(),
      titulo,
      monto: Number(monto),
      categoryId: selectedCategory,
    });

    // Limpiar inputs
    setTitulo("");
    setMonto("");
    if (showError) toggleError(); 

    // Volver a Categories
    navigation.navigate("Categories");
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 15 }}>Nuevo Gasto</Text>

      {showError && (
        <Text style={{ color: "red", marginBottom: 10 }}>
          Por favor completa todos los campos
        </Text>
      )}

      <Text>Selecciona categoría:</Text>
      <Picker
        selectedValue={selectedCategory}
        onValueChange={(itemValue) => setSelectedCategory(itemValue)}
        style={{ marginVertical: 10 }}
      >
        {categories.map((cat) => (
          <Picker.Item key={cat.id} label={cat.nombre} value={cat.id} />
        ))}
      </Picker>

      <TextInput
        placeholder="Descripción"
        style={styles.input}
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        placeholder="Monto"
        keyboardType="numeric"
        style={styles.input}
        value={monto}
        onChangeText={setMonto}
      />

      <Button title="Guardar Gasto" onPress={guardarGasto} />

      <View style={{ marginTop: 20 }}>
        <BotonVolverMenu />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, padding: 10, marginBottom: 10 },
});
