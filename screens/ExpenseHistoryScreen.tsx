import React, { useState, useEffect } from "react";
import { View, Text, FlatList, StyleSheet, Button } from "react-native";
import { expenses } from "../data/expenses";
import { categories } from "../data/categories";
import BotonVolverMenu from "../components/BotonVolverMenu";

export default function ExpenseHistoryScreen({ navigation }: any) {
  const [expenseList, setExpenseList] = useState(expenses);

  useEffect(() => {
    const sorted = [...expenses].sort((a, b) => Number(b.id) - Number(a.id));
    setExpenseList(sorted);
  }, [expenses]);

  const renderItem = ({ item }: any) => {
    const categoria = categories.find((c) => c.id === item.categoryId);

    return (
      <View style={styles.item}>
        <Text style={styles.title}>{item.titulo}</Text>
        <Text>Categoría: {categoria?.nombre || "Sin categoría"}</Text>
        <Text>Monto: ${item.monto}</Text>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={styles.header}>Historial de Gastos</Text>

      <FlatList
        data={expenseList}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />

      <View style={{ marginTop: 20 }}>
        <Button
          title="Ver Análisis"
          onPress={() => navigation.navigate("ExpenseAnalysis")}
        />
      </View>

      <View style={{ marginTop: 20 }}>
        <BotonVolverMenu />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#ccc",
    marginBottom: 5,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
